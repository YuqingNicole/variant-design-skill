-- Anonymous counts of four actions on the site (website/src/tally.ts, docs/accounts.md, the privacy page).
-- One row per event, language, path and hour, with how many times it happened. There is no row per visit and no column that
-- could hold a visitor: no account, cookie, IP address, user agent or other identifier. Nobody can read the counts through the
-- public API: visitors can only add one through count_event(). Counts older than 13 months are deleted when a later one is
-- added (there is no scheduler).

create table public.event_counts (
  hour timestamptz not null check (hour = date_trunc('hour', hour, 'UTC')),
  event text not null check (event in ('copy_install_command', 'github_click', 'submit_cta', 'sponsor_cta')),
  language text not null check (language in ('zh', 'en')),
  path text not null check (path ~ '^/[a-z0-9/_-]{0,119}$'),
  hits integer not null default 1 check (hits > 0),
  primary key (hour, event, language, path)
);

-- Row-level security on and no policies, and no table privileges: the public roles can neither read nor write the table directly.
alter table public.event_counts enable row level security;
revoke all on table public.event_counts from anon, authenticated;

-- The only way in. As with log_search(), a site-wide cap of 2000 an hour bounds a flood from a script and an advisory lock makes
-- the check and the write one step. An unknown event or an address in an unexpected form is dropped quietly, so free text cannot
-- be stored; the page never waits for the answer.
create or replace function public.count_event(p_event text, p_language text, p_path text)
returns void
language plpgsql
security definer
set search_path = ''
as $body$
declare
  this_hour timestamptz := date_trunc('hour', now(), 'UTC');
begin
  if p_event is null or p_event not in ('copy_install_command', 'github_click', 'submit_cta', 'sponsor_cta') then return; end if;
  if p_path is null or p_path !~ '^/[a-z0-9/_-]{0,119}$' then return; end if;
  perform pg_advisory_xact_lock(hashtext('public.count_event'));
  if (select coalesce(sum(c.hits), 0) from public.event_counts c where c.hour = this_hour) >= 2000 then return; end if;
  delete from public.event_counts where hour < now() - interval '13 months';
  insert into public.event_counts as c (hour, event, language, path)
  values (this_hour, p_event, case when p_language = 'zh' then 'zh' else 'en' end, p_path)
  on conflict (hour, event, language, path) do update set hits = c.hits + 1;
end;
$body$;
-- anon only: the page sends the public key and never a session, signed in or not.
revoke all on function public.count_event(text, text, text) from public, anon, authenticated;
grant execute on function public.count_event(text, text, text) to anon;
