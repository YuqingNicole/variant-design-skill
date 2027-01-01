// How often each MCP tool is called (supabase/migrations/20270101000000_mcp_counts.sql, the privacy page): the tool, the language and
// whether there was a result. No search text, id, address or client detail is passed in, so none can be sent. Production only.
export async function countCall({ tool, language, found }, { env = process.env, send = fetch } = {}) {
  const url = env.VITE_SUPABASE_URL, key = env.VITE_SUPABASE_ANON_KEY;
  if (env.VERCEL_ENV !== 'production' || !url || !key) return;
  await send(`${url}/rest/v1/rpc/count_mcp_call`, { method: 'POST', signal: AbortSignal.timeout(3000),
    headers: { apikey: key, 'content-type': 'application/json' }, body: JSON.stringify({ p_tool: tool, p_language: language, p_found: found }) });
}
