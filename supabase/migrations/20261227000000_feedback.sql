-- Feedback from the button on every page (website/src/FeedbackDialog.tsx, docs/accounts.md, the privacy page).
-- Visitors do not need an account. They can only add a message through submit_feedback(); nobody can read the table through the
-- public API. The maintainer reads it in the Supabase dashboard (Table Editor → feedback). No account, cookie, IP address, user
-- agent or other identifier is stored; the email is there only when the visitor typed one for a reply.

create table public.feedback (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  message text not null check (char_length(message) between 5 and 2000),
  email text check (char_length(email) <= 320 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  path text not null check (path ~ '^/[a-z0-9/_-]{0,119}$'),
  language text not null check (language in ('zh', 'en'))
);

-- Row-level security on and no policies, and no table privileges: the public roles can neither read nor write the table directly.
alter table public.feedback enable row level security;
revoke all on table public.feedback from anon, authenticated;

-- The only way in. Security definer so it can insert past RLS. A site-wide cap of 200 messages in 24 hours bounds a flood from a
-- script, and an advisory lock makes the check and the write one step. Over the cap, or with a message or email out of bounds, it
-- raises and the form says the message was not sent. An address in an unexpected form is stored as /other, never as typed.
create or replace function public.submit_feedback(p_message text, p_email text, p_path text, p_language text)
returns void
language plpgsql
security definer
set search_path = ''
as $body$
begin
  perform pg_advisory_xact_lock(hashtext('public.submit_feedback'));
  if (select count(*) from public.feedback f where f.created_at > now() - interval '1 day') >= 200 then
    raise exception 'too_much_feedback';
  end if;
  insert into public.feedback (message, email, path, language)
  values (
    btrim(p_message, E' \t\r\n'),
    nullif(btrim(p_email, E' \t\r\n'), ''),
    case when p_path ~ '^/[a-z0-9/_-]{0,119}$' then p_path else '/other' end,
    case when p_language = 'zh' then 'zh' else 'en' end
  );
end;
$body$;
-- anon only: the page sends the public key and never a session, signed in or not.
revoke all on function public.submit_feedback(text, text, text, text) from public, anon, authenticated;
grant execute on function public.submit_feedback(text, text, text, text) to anon;
