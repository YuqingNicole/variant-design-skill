// Sends a visitor's feedback to the maintainer's Supabase project (supabase/migrations/20261227000000_feedback.sql): a plain fetch to
// the RPC endpoint with the public key, as the sponsor form does (sponsor-inquiry.ts). It carries the message, the email if one was
// typed, the page path and the language: no cookies, no referrer and never the visitor's session. The privacy page describes this.
declare const __SUPABASE__: { url: string; key: string } | undefined;
const config = typeof __SUPABASE__ === 'undefined' ? undefined : __SUPABASE__;
export const messageLimits = { min: 5, max: 2000 };
// The same limits as the table. Characters are counted as the database counts them, so an emoji is one.
export function checkFeedback(message: string, email: string): { message?: 'short' | 'long'; email?: 'email' } {
  const length = [...message.trim()].length, address = email.trim();
  return {
    ...(length < messageLimits.min ? { message: 'short' as const } : length > messageLimits.max ? { message: 'long' as const } : {}),
    ...(address && ([...address].length > 320 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(address)) ? { email: 'email' as const } : {}),
  };
}
export type Feedback = { message: string; email: string; path: string; language: 'zh' | 'en' };
export function feedbackBody({ message, email, path, language }: Feedback) {
  return { p_message: message.trim(), p_email: email.trim() || null, p_path: path, p_language: language };
}
// Rejects when no project is configured, the table does not exist yet (404), the day's cap is reached or the network fails.
export async function sendFeedback(feedback: Feedback) {
  if (!config?.url || !config.key) throw new Error('not_configured');
  const response = await fetch(`${config.url}/rest/v1/rpc/submit_feedback`, {
    method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(15_000),
    headers: { apikey: config.key, 'content-type': 'application/json' }, body: JSON.stringify(feedbackBody(feedback)),
  });
  if (!response.ok) throw new Error(`feedback_${response.status}`);
}
