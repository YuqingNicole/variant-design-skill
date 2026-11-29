-- Member totals behind the footer's join line (website/src/member-stats.ts, docs/accounts.md). Owner request 2026-11-29.
-- Counts only: how many accounts exist and how many were created on the previous UTC day. No id, email, name or picture
-- leaves the database. Small numbers stay hidden so a total never points at a handful of people: the total is returned
-- only from 100 accounts up, and yesterday's sign-ups only from 5 up (and only when the total is shown). Below that the
-- function returns nulls and the site shows no number at all.
create or replace function public.member_stats()
returns table (members bigint, yesterday bigint)
language sql
stable
security definer
set search_path = ''
as $body$
  with c as (
    select count(*) as total,
           count(*) filter (where u.created_at >= date_trunc('day', now() at time zone 'utc') at time zone 'utc' - interval '1 day'
                              and u.created_at < date_trunc('day', now() at time zone 'utc') at time zone 'utc') as day
    from auth.users u
    where u.deleted_at is null
  )
  select case when c.total >= 100 then c.total end,
         case when c.total >= 100 and c.day >= 5 then c.day end
  from c;
$body$;
revoke all on function public.member_stats() from public;
grant execute on function public.member_stats() to anon, authenticated;
