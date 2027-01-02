-- count_mcp_call() refused every real call: in PL/pgSQL `found` is a built-in variable, so `on conflict (day, tool, language, found)`
-- was ambiguous (42702) and nothing was written. Naming the key's constraint avoids the name. Nothing else changes, and
-- `create or replace` keeps the grants of 20270101000000_mcp_counts.sql.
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
  on conflict on constraint mcp_counts_pkey do update set calls = c.calls + 1;
end;
$body$;
