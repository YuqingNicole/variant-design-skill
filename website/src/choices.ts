// What the visitor allowed (docs/design-system.md 12.32). The site's own storage is necessary and always on; the two optional
// categories are off until the visitor turns them on, and nothing in them runs before that (tally.ts, search-stats.ts).
// The names here avoid "cookie" and "consent" on purpose: content blockers stop files and hide elements called that, and then the
// footer's button would do nothing. The privacy page lists every category: change it in the same commit.
export const choiceKey = 'variant-choices';
// Raise it when a category starts covering something new: an answer to an older policy no longer counts, and the card asks again.
export const policy = 1;
export type Optional = 'usage' | 'marketing';
export type Choice = Record<Optional, boolean>;
export const parseChoice = (raw: string | null): Choice | null => {
  try {
    const c = JSON.parse(raw ?? 'null');
    return c?.policy === policy && typeof c.usage === 'boolean' && typeof c.marketing === 'boolean' ? { usage: c.usage, marketing: c.marketing } : null;
  } catch { return null; }
};
// With storage blocked the answer lasts for this page.
let unsaved: Choice | null = null;
// Read each time, so an answer given or cleared in another tab counts here at once.
export const readChoice = (): Choice | null => { try { return parseChoice(localStorage.getItem(choiceKey)) ?? unsaved; } catch { return unsaved; } };
// Global Privacy Control and Do Not Track are a decline, whatever was stored before.
export const refused = () => {
  const n = navigator as Navigator & { globalPrivacyControl?: boolean };
  return n.globalPrivacyControl === true || n.doNotTrack === '1';
};
export const allowed = (category: Optional) => !refused() && readChoice()?.[category] === true;
export const savedEvent = 'variant-choices-saved', openEvent = 'variant-choices-open';
export function saveChoice({ usage, marketing }: Choice) {
  unsaved = null;
  try { localStorage.setItem(choiceKey, JSON.stringify({ policy, usage, marketing })); } catch { unsaved = { usage, marketing }; }
  dispatchEvent(new Event(savedEvent));
}
export const openChoices = () => dispatchEvent(new Event(openEvent));
