import type { User } from './account';
// Whether the signed-in account is the site owner's (videos-access.ts). This file is public, so it holds only the SHA-256 of the owner's
// address, trimmed and in lower case; a build may name another account with VITE_OWNER_EMAIL_SHA256 (docs/accounts.md). An address nobody
// has verified never matches. This decides what the site shows; it does not protect data (docs/accounts.md).
declare const __OWNER_EMAIL_SHA256__: string | undefined;
const OWNER_EMAIL_SHA256 = (typeof __OWNER_EMAIL_SHA256__ === 'undefined' ? '' : __OWNER_EMAIL_SHA256__) || '6ec9038507de9bc820692b8068b86517aec7db8420ced78a2d73088ef6e36dbd';
type Who = Pick<User, 'email' | 'proof'>;
const plain = (email?: string) => (email ?? '').trim().toLowerCase();
// Proven by the emailed link, or by the Google account that carries the same address.
const verified = ({ email, proof }: Who) => Boolean(proof?.email_confirmed_at || proof?.identities?.some(i => i.provider === 'google' && plain(i.identity_data?.email) === plain(email)));
export async function isOwner(user: Who, expected = OWNER_EMAIL_SHA256) {
  if (!plain(user.email) || !verified(user)) return false;
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(plain(user.email)));
  return [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, '0')).join('') === expected.toLowerCase();
}
// Null as well when the library has no video: the section then has no tab and no page, for the owner too.
export const openVideos = async (user: Who) => { const part = await isOwner(user) ? await import('./videos-part') : null; return part?.any ? part : null; };
