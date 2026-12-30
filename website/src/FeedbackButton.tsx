import { useEffect, useRef, useState } from 'react';
import { t } from './i18n/localized';
import { useLocale, useRoute } from './i18n/LocaleProvider';
import { toolRoute } from './tool-route';
import { JumpButton } from './JumpButton';
import { watchScroll } from './scroll-away';
// The quiet "Feedback" button on every page but the full-screen tools (docs/design-system.md 12.29). Desktops: an upright pill in the
// page's right margin, outside the content's edge, so it never lies over a card. Phones: a round icon above the tab bar, in one row with
// the home's search field; the row steps aside while the reader scrolls down (scroll-away.ts). The dialog, its copy and the request (FeedbackDialog.tsx) load on the first press.
// The quick-jump button (JumpButton.tsx) shares its column, above it.
const label = { zh: '反馈', en: 'Feedback' };
const failure = { zh: '反馈没有加载出来。请刷新页面，或者', en: 'Feedback did not load. Reload the page, or ' }, issue = { zh: '打开 GitHub Issue', en: 'open a GitHub issue' };
export function FeedbackButton() {
  const language = useLocale(), route = useRoute(), button = useRef<HTMLButtonElement>(null);
  const [Dialog, setDialog] = useState<null | typeof import('./FeedbackDialog').FeedbackDialog>(null), [open, setOpen] = useState(false), [failed, setFailed] = useState(false);
  useEffect(watchScroll, []);
  if (toolRoute(route)) return null;
  // A chunk that cannot be fetched first reloads the page once (main.tsx, vite:preloadError). When that has just happened, say so here.
  // The words ask for a reload, not a second press: some browsers remember a failed module and never fetch it again.
  const show = () => { setFailed(false); import('./FeedbackDialog').then(m => { setDialog(() => m.FeedbackDialog); setOpen(true); }).catch(() => setFailed(true)); };
  return <div className="site-feedback content-page"><JumpButton language={language} route={route}/>
    <button ref={button} type="button" className="site-feedback-button" aria-haspopup="dialog" aria-label={t(label, language)} onClick={show}>
      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><path d="M3 4.5h14v9.5H9.5L6 17v-3H3z"/></svg><span aria-hidden="true">{t(label, language)}</span></button>
    {failed && <p className="site-feedback-failed" role="alert">{t(failure, language)}<a href="https://github.com/YuqingNicole/variant-design-skill/issues/new" target="_blank" rel="noreferrer">{t(issue, language)}</a></p>}
    {/* Kept after the first press, so closing by mistake does not lose what was typed. */}
    {Dialog && <Dialog language={language} open={open} onClose={() => { setOpen(false); button.current?.focus(); }}/>}
  </div>;
}
