// The footer's member line (owner request 2026-11-29): real account totals from member_stats()
// (supabase/migrations/20261129000000_member_stats.sql), never a typed-in figure. A plain fetch with the public key, so the
// Supabase library stays unloaded, and one answer per browser every 12 hours (localStorage). The database returns nulls
// below 100 accounts (and below 5 sign-ups a day), and then the line is not shown. Without a project at build time, or before
// the migration runs, nothing is shown either.
declare const __SUPABASE__: { url: string; key: string } | undefined;
const raw = typeof __SUPABASE__ === 'undefined' ? undefined : __SUPABASE__;
const config = raw?.url && raw?.key ? raw : undefined;
export type MemberStats = { members: number; yesterday: number | null };
const key = 'variant-member-stats', ttl = 12 * 3_600_000;
const parse = (row: unknown): MemberStats | null => {
  const r = row as { members?: unknown; yesterday?: unknown } | null, n = Number(r?.members), y = Number(r?.yesterday);
  return r && r.members != null && Number.isFinite(n) && n > 0 ? { members: n, yesterday: r.yesterday != null && Number.isFinite(y) && y > 0 ? y : null } : null;
};
let pending: Promise<MemberStats | null> | null = null;
export function memberStats(): Promise<MemberStats | null> {
  if (!config) return Promise.resolve(null);
  try {
    const kept = JSON.parse(localStorage.getItem(key) ?? 'null') as { at?: number; stats?: unknown } | null;
    if (kept && typeof kept.at === 'number' && Date.now() - kept.at < ttl) return Promise.resolve(parse(kept.stats));
  } catch { /* fetch again */ }
  return pending ??= fetch(`${config.url}/rest/v1/rpc/member_stats`, { method: 'POST', headers: { apikey: config.key, 'content-type': 'application/json' }, body: '{}' })
    .then(async response => {
      // A missing function (migration not run) is remembered like an empty answer, so it costs one request per 12 hours.
      const rows = response.ok ? await response.json() : null, row = Array.isArray(rows) ? rows[0] ?? null : null;
      try { localStorage.setItem(key, JSON.stringify({ at: Date.now(), stats: row })); } catch { /* asked again next visit */ }
      return parse(row);
    })
    .catch(() => null);
}
