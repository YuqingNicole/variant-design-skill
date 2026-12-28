import { useSyncExternalStore } from 'react';
import { currentAccount, onAccount } from './account';
// Videos are shown to the signed-in owner only (owner, 2026-12-28). Every page starts without them; once the account is known to be the
// owner's (owner.ts), their one chunk (videos-part.ts) is fetched and the links, counts, search entries and pages appear in
// place. Signing out takes them away again. This hides the section; it is not access control: the chunk's address answers anyone.
export type VideosPart = typeof import('./videos-part');
type Access = 'checking' | 'open' | 'closed' | 'failed';
let access: Access = 'closed', part: VideosPart | null = null, checked = '', library: Parameters<VideosPart['show']>[1];
const listeners = new Set<() => void>();
const put = (next: Access, videos: VideosPart | null = null) => { const was = part; access = next; part = videos; if (was !== videos) { was?.show(false, library); videos?.show(true, library); } listeners.forEach(fn => fn()); };
function follow() {
  const { status, user } = currentAccount();
  // Supabase reports the same session again on every token refresh, and the account store also reports its dialogs.
  const who = user ? `${user.id} ${user.email} ${user.proof?.email_confirmed_at}` : status;
  if (who === checked) return;
  checked = who; put(user || status === 'loading' ? 'checking' : 'closed');
  if (user) import('./owner').then(m => m.openVideos(user)).then(videos => { if (who === checked) put(videos ? 'open' : 'closed', videos); }, () => { if (who === checked) { console.error('Videos failed to load'); put('failed'); } });
}
if (typeof window !== 'undefined') { onAccount(follow); follow(); }

// The reference library hands itself over when a page has it, so this file does not bring it to every page.
export const joinLibrary = (extend: typeof library) => { library = extend; part?.show(true, extend); };
export const videosPart = () => part;
export const onVideos = (fn: () => void) => { listeners.add(fn); return () => { listeners.delete(fn); }; };
export const useVideos = () => useSyncExternalStore(onVideos, videosPart, () => null);
export const useVideosAccess = () => useSyncExternalStore(onVideos, () => access, (): Access => 'closed');
// Resolves once it is known whether this visitor gets the videos.
export const videosSettled = () => new Promise<void>(resolve => { if (access !== 'checking') return resolve(); const stop = onVideos(() => { if (access !== 'checking') { stop(); resolve(); } }); });
