import { lazy, Suspense, useState } from 'react';
import type { Language } from './direction-engine';
import { locales } from './i18n/locales';
import './connect-button.css';

// The dialog carries the install commands and prompts (docs-content), so it loads only when the button is pressed and stays out of the home's script.
const ConnectDialog = lazy(() => import('./ConnectDialog'));
// Phones, and English up to 1240px, show the first word only (`lang` is the button's own: a page can be in the other language); the button's name is always the whole label (connect-button.css).
// Each press mounts a fresh dialog; the closed one stays until then, so it can fade out.
export function ConnectButton({ language }: { language: Language }) {
  const [open, setOpen] = useState(0);
  return <><button type="button" className="site-connect" lang={locales[language].htmlLang} aria-haspopup="dialog" aria-label={language === 'zh' ? '安装技能' : 'Install the skill'} onClick={() => setOpen(n => n + 1)}>{language === 'zh' ? <>安装<span>技能</span></> : <>Install<span> the skill</span></>}</button>{open > 0 && <Suspense fallback={null}><ConnectDialog key={open} language={language}/></Suspense>}</>;
}
