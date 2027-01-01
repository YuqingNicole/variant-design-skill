-- Anonymous counts of calls to the remote MCP server (website/server/mcp-count.mjs, docs/accounts.md, the privacy page).
-- One row per day, tool, language and whether the call had a result, with how many there were. There is no row per call and no
-- column that could hold a search, a reference, an address, a client or a person. Nobody can read the counts through the public
-- API. Counts older than 13 months are deleted when a later one is added (there is no scheduler).

create table public.mcp_counts (
  day date not null,
  tool text not null check (tool in ('search_references', 'get_reference', 'find_similar_references', 'list_collections')),
  language text not null check (language in ('zh', 'en')),
  found boolean not null,
  calls bigint not null default 1 check (calls > 0),
  primary key (day, tool, language, found)
);

-- Row-level security on and no policies, and no table privileges: the public roles can neither read nor write the table directly.
alter table public.mcp_counts enable row level security;
revoke all on table public.mcp_counts from anon, authenticated;

-- The only way in. An unknown value is dropped quietly. The table grows by at most 16 rows a day whatever is sent, so it needs no
-- cap; the key is public, so the counts show roughly how much the tools are used and prove nothing.
create or replace function public.count_mcp_call(p_tool text, p_language text, p_found boolean)
returns void
language plpgsql
security definer
set search_path = ''
as $body$
declare
  today date := (now() at time zone 'utc')::date;
begin
  if p_found is null or p_language is null or p_language not in ('zh', 'en') then return; end if;
  if p_tool is null or p_tool not in ('search_references', 'get_reference', 'find_similar_references', 'list_collections') then return; end if;
  delete from public.mcp_counts where day < today - interval '13 months';
  insert into public.mcp_counts as c (day, tool, language, found) values (today, p_tool, p_language, p_found)
  on conflict (day, tool, language, found) do update set calls = c.calls + 1;
end;
$body$;
revoke all on function public.count_mcp_call(text, text, boolean) from public, anon, authenticated;
grant execute on function public.count_mcp_call(text, text, boolean) to anon;
