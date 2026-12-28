import type { Locale } from './i18n/locales';
import type { JumpSection } from './quick-jump';
// The wheel's sections counted over the whole library, set while the owner is signed in (videos-part.ts) and read as the wheel opens.
// On its own so that neither the wheel nor that file pulls the account code out of the chunk every page already has.
export const own: { sections?: Record<Locale, JumpSection[]> } = {};
