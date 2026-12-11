// A signed-in visitor's search history, kept in their account (owner request 2026-12-12; supabase/migrations/
// 20261212000000_search_history.sql): one row per user holding the newest twenty searches, read each time a search opens so it
// follows them across devices. Signed out, nothing here runs: the phone sheet keeps its browser-only history as before
// (SearchSheet.tsx) and the site-wide search keeps none. Only the search dialogs import this, so no page carries it up front.
// Like the reference pack: changes are written 0.4 s later, one write at a time with the newest list; a failed write is shown
// and sent again with the next change or the next time a search opens. Before the migration runs the table is missing, and
// the feature stays out of sight without errors.
import { useEffect, useSyncExternalStore } from 'react';
import { accountClient, useAccount } from './account';
import { addTerm, mergeTerms, missingTable, parseTerms, removeTerm } from './search-history-list';

// The phone sheet's browser-only history (signed out). The first account write after sign-in carries it over, then it is removed.
export const localHistoryKey = 'variant-design:search-history';
const table = 'search_history', delay = 400;
type State = { userId: string | null; status: 'idle' | 'loading' | 'ready' | 'off'; terms: string[]; failed: boolean };
const initial: State = { userId: null, status: 'idle', terms: [], failed: false };
let state = initial;
const listeners = new Set<() => void>();
const set = (next: Partial<State>) => { state = { ...state, ...next }; listeners.forEach(fn => fn()); };
const subscribe = (fn: () => void) => { listeners.add(fn); return () => { listeners.delete(fn); }; };

let loaded: string | null = null; // the user whose account list has been read at least once on this page
let dirty = false;                // the list has changes the account does not have yet (not sent, or the write failed)
let importing = false;            // the list includes this browser's old history, to forget after the next successful write
let running = false, again = false, timer: ReturnType<typeof setTimeout> | undefined;

const readLocal = () => { try { return parseTerms(JSON.parse(localStorage.getItem(localHistoryKey) ?? '[]')); } catch { return []; } };
const forgetLocal = () => { try { localStorage.removeItem(localHistoryKey); } catch { /* nothing to forget */ } };
function reset() { clearTimeout(timer); loaded = null; dirty = false; importing = false; set(initial); }

async function load(userId: string) {
  set({ userId, status: 'loading' });
  try {
    const { data, error } = await (await accountClient()).from(table).select('terms').eq('user_id', userId).maybeSingle();
    if (state.userId !== userId) return;
    if (error) { if (missingTable(error)) { set({ status: 'off' }); return; } throw error; }
    // First read: keep anything searched while it loaded. A list with unsent changes wins over the account's; otherwise the
    // account's list is the newest there is.
    const account = parseTerms(data?.terms), base = loaded !== userId ? mergeTerms(state.terms, account) : dirty ? state.terms : account;
    const local = readLocal(), terms = mergeTerms(base, local);
    loaded = userId;
    if (local.length) importing = true;
    if (local.length || terms.length !== account.length || terms.some((x, i) => x !== account[i])) dirty = true;
    set({ status: 'ready', terms });
    if (dirty) void flush();
  } catch (error) {
    console.warn('search history unavailable', error);
    if (state.userId === userId) set({ status: 'idle' });// tried again the next time a search opens
  }
}

async function flush() {
  clearTimeout(timer);
  if (state.status !== 'ready' || !state.userId) return;// a list changed while loading is written when the read lands
  if (running) { again = true; return; }
  running = true;
  do {
    again = false;
    const { userId, terms } = state, carried = importing;
    try {
      const { error } = await (await accountClient()).from(table).upsert({ user_id: userId, terms, updated_at: new Date().toISOString() });
      if (error) { if (missingTable(error)) { set({ status: 'off' }); break; } throw error; }
      if (state.terms === terms) dirty = false;
      if (carried) { importing = false; forgetLocal(); }
      if (state.failed) set({ failed: false });
    } catch (error) { console.warn('search history not saved', error); set({ failed: true }); break; }
  } while (again);
  running = false;
}
function change(terms: string[], now: boolean) {
  dirty = true; set({ terms });
  if (now) void flush(); else { clearTimeout(timer); timer = setTimeout(() => void flush(), delay); }
}

// `on` is true while the signed-in visitor's account list is in use (loading or loaded); the dialogs fall back to their
// signed-out behaviour otherwise. `add` returns whether the term went to the account.
export function useSearchHistory() {
  const account = useAccount(), current = useSyncExternalStore(subscribe, () => state, () => initial);
  const userId = account.status === 'signed-in' ? account.user?.id ?? null : null;
  useEffect(() => {
    if (!userId) { if (state.userId) reset(); return; }
    if (state.userId !== userId) reset();
    if (state.status !== 'off' && state.status !== 'loading') void load(userId);
  }, [userId]);
  const on = Boolean(userId) && current.userId === userId && (current.status === 'loading' || current.status === 'ready');
  return {
    on, terms: on ? current.terms : [], failed: on && current.failed,
    add(q: string, now = false) { if (!on) return false; const next = addTerm(state.terms, q); if (next !== state.terms) change(next, now); return true; },
    remove(q: string) { if (on) change(removeTerm(state.terms, q), false); },
    clear() { if (on) change([], false); },
  };
}
