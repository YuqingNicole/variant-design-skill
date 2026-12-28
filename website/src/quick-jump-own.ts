import type { Locale } from './i18n/locales';
import type { JumpSection } from './quick-jump';
// The wheel's sections counted over the whole library, set while the owner is signed in (videos-part.ts) and drawn by QuickJump.tsx.
// On its own so that neither the wheel nor that file pulls the account code out of the chunk every page already has.
type Own = Record<Locale, JumpSection[]> | undefined;
let sections: Own;
const listeners = new Set<() => void>();
export const own = () => sections;
export const setOwn = (next: Own) => { sections = next; listeners.forEach(fn => fn()); };
export const onOwn = (fn: () => void) => { listeners.add(fn); return () => { listeners.delete(fn); }; };
