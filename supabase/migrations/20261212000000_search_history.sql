-- Search history for signed-in visitors (website/src/search-history.ts, docs/accounts.md). Owner request 2026-12-12.
-- One row per signed-in user: their newest searches as plain text, newest first, at most twenty (the site trims, dedupes and
-- caps the list; the checks below only bound what a caller can store). Signed-out visitors store nothing here.

create table public.search_history (
  user_id uuid primary key references auth.users (id) on delete cascade,
  terms text[] not null default '{}'
    check (cardinality(terms) <= 20 and pg_column_size(terms) < 16384),
  updated_at timestamptz not null default now()
);

-- Row-level security: a signed-in user reads and writes only their own row; anonymous callers see nothing.
alter table public.search_history enable row level security;
create policy "read own search history" on public.search_history for select to authenticated using ((select auth.uid()) = user_id);
create policy "create own search history" on public.search_history for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "update own search history" on public.search_history for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "delete own search history" on public.search_history for delete to authenticated using ((select auth.uid()) = user_id);
revoke all on public.search_history from anon;
grant select, insert, update, delete on public.search_history to authenticated;

-- delete_my_account() (20261115000000_reference_packs.sql) deletes the caller from auth.users; this row goes with it through
-- the foreign key's on delete cascade, the same way the reference pack does.
