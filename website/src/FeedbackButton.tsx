import { useRef, useState } from 'react';
import { t } from './i18n/localized';
import { useLocale, useRoute } from './i18n/LocaleProvider';
import { toolRoute } from './tool-route';
// The quiet "Feedback" button on every page but the full-screen tools (docs/design-system.md 12.29). Desktops: an upright pill in the
// page's right margin, outside the content's edge, so it never lies over a card. Phones: a round icon above the tab bar, in one row with
// the home's search field. The dialog, its copy and the request (FeedbackDialog.tsx) load on the first press.
const label = { zh: '反馈', en: 'Feedback' };
export function FeedbackButton() {
  const language = useLocale(), route = useRoute(), button = useRef<HTMLButtonElement>(null);
  const [Dialog, setDialog] = useState<null | typeof import('./FeedbackDialog').FeedbackDialog>(null), [open, setOpen] = useState(false);
  if (toolRoute(route)) return null;
  // A chunk that cannot be fetched is handled in main.tsx (vite:preloadError); here it only must not break the page.
  const show = () => import('./FeedbackDialog').then(m => { setDialog(() => m.FeedbackDialog); setOpen(true); }, () => {});
  return <div className="site-feedback content-page">
    <button ref={button} type="button" className="site-feedback-button" aria-haspopup="dialog" aria-label={t(label, language)} onClick={show}>
      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><path d="M3 4.5h14v9.5H9.5L6 17v-3H3z"/></svg><span aria-hidden="true">{t(label, language)}</span></button>
    {/* Kept after the first press, so closing by mistake does not lose what was typed. */}
    {Dialog && <Dialog language={language} open={open} onClose={() => { setOpen(false); button.current?.focus(); }}/>}
  </div>;
}
