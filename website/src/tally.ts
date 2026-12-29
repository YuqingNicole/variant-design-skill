import { parseLocale } from './i18n/locale-route';
import { allowed, savedEvent, type Optional } from './choices';
// Anonymous counts of four actions (supabase/migrations/20261226000000_event_counts.sql). A count sends the event's name, the
// page language and the page path, nothing else; the database adds the hour. On only in a production deploy (vite.config.ts), so
// development, CI and previews send nothing, and there only once the visitor has allowed the event's category (choices.ts). The privacy page describes all of this: change it in the same commit.
// The file has a neutral name on purpose: its build chunk also carries shared code, and an ad blocker that stopped a chunk called
// "event-…" or "analytics-…" would stop the page.
declare const __COUNT_EVENTS__: boolean | undefined;
declare const __SUPABASE__: { url: string; key: string } | undefined;
const categories = { copy_install_command: 'usage', github_click: 'usage', submit_cta: 'usage', sponsor_cta: 'marketing' } satisfies Record<string, Optional>;
export type CountedEvent = keyof typeof categories;
const on = typeof __COUNT_EVENTS__ !== 'undefined' && __COUNT_EVENTS__;
const config = on && typeof __SUPABASE__ !== 'undefined' && __SUPABASE__?.url && __SUPABASE__.key ? __SUPABASE__ : undefined;
// An address with no page behind it (a mistyped or made-up one) could hold anything, so it is never sent. The server answers it with
// 404.html, which is noindex and has no canonical link (scripts/prerender.mjs), whatever view the script then draws.
const known = () => !document.querySelector('.not-found') && !(document.querySelector('meta[name=robots][content=noindex]') && !document.querySelector('link[rel=canonical]'));
const here = () => parseLocale(location.pathname.replace(/\/+$/, '') || '/').route;
// The page as counts and feedback (feedback.ts) name it: the path without the language, or /other for an address with no page.
export const pagePath = () => { const route = here(); return /^\/[a-z0-9/_-]{0,119}$/.test(route) && known() ? route : '/other'; };

export function countEvent(event: CountedEvent) {
  if (!config || !allowed(categories[event])) return;
  try {
    // keepalive: the click may leave the page. No cookies, no referrer, and never the visitor's session.
    fetch(`${config.url}/rest/v1/rpc/count_event`, {
      method: 'POST', keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer',
      headers: { apikey: config.key, 'content-type': 'application/json' },
      body: JSON.stringify({ p_event: event, p_language: document.documentElement.lang.startsWith('zh') ? 'zh' : 'en', p_path: pagePath() }),
    }).catch(() => {});
  } catch { /* a count never gets in the way of the page */ }
}

const repo = /^https:\/\/github\.com\/YuqingNicole\/variant-design-skill(?=$|[/?#])/;
// What a link counts as. On /submit and /sponsor the button is the one that opens the GitHub form (or jumps to the inquiry form);
// elsewhere it is the link to that page. Other issue links (a takedown, a privacy question) are not counted.
function linkEvent(a: HTMLAnchorElement): CountedEvent | undefined {
  const from = here();
  if (repo.test(a.href)) {
    if (!a.pathname.includes('/issues')) return 'github_click';
    if (!a.pathname.includes('/issues/new')) return;
    return from === '/submit' ? 'submit_cta' : from === '/sponsor' ? 'sponsor_cta' : undefined;
  }
  if (a.origin !== location.origin) return;
  const to = parseLocale(a.pathname).route;
  if (to === '/sponsor' && (from === to ? a.hash === '#inquiry' : !a.hash)) return 'sponsor_cta';
  if (to === '/submit' && from !== to && !a.hash) return 'submit_cta';
}

// One listener for every link, so a new link to the repository or to those pages is counted without more code. The copy listener
// covers an install command selected and copied by hand (the skills page has no copy button); the text is only tested here.
// Nothing listens until a category is allowed; countEvent asks again for each event, so turning one off works at once.
export function watchEvents() {
  if (!config) return;
  if (!allowed('usage') && !allowed('marketing')) { addEventListener(savedEvent, watchEvents, { once: true }); return; }
  const click = (e: MouseEvent) => {
    const a = e.button < 2 && e.target instanceof Element && e.target.closest<HTMLAnchorElement>('a[href]'), event = a && linkEvent(a);
    if (event) countEvent(event);
  };
  addEventListener('click', click, true); addEventListener('auxclick', click, true);
  addEventListener('copy', e => {
    const field = e.target instanceof HTMLTextAreaElement ? e.target : null;
    const text = field ? field.value.slice(field.selectionStart, field.selectionEnd) : String(getSelection());
    if (/(git clone|npx skills add|claude plugin (marketplace add|install))\s.*variant-design/i.test(text)) countEvent('copy_install_command');
  });
}
