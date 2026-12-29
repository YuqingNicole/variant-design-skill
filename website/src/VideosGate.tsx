import { useEffect, useState, type ReactNode } from 'react';
import type { Locale } from './i18n/locales';
import { t, type Localized } from './i18n/localized';
import { LibraryPage } from './LibraryPage';
import { SiteFooter, SiteHeader } from './SiteChrome';
import { useVideosAccess } from './videos-access';
// /browse/videos and any /inspiration/ address without a public page (main.tsx). The signed-in owner gets the page as it always was;
// everyone else gets the ordinary not-found page, which is also what the server sends for these addresses (status 404, noindex).
const m = { loading: { zh: '正在加载…', en: 'Loading…' }, failed: { zh: '页面没有加载出来，可能是网络中断。', en: 'This page did not load. The connection may have dropped.' }, reload: { zh: '重新加载', en: 'Reload' } } satisfies Record<string, Localized>;
export function VideosGate({ route, locale }: { route: string; locale: Locale }) {
  const access = useVideosAccess(), [page, setPage] = useState<ReactNode>(null), [failed, setFailed] = useState(false);
  useEffect(() => {
    setPage(null); setFailed(false);
    if (access !== 'open') return;
    let live = true; const section = route.startsWith('/browse/') ? route.slice(8) : undefined, id = section ? undefined : route.slice(13);
    Promise.all([import('./InspirationPage'), import('./reference-library')]).then(async ([p, library]) => { await p.prepare(route, locale);
      if (live) setPage(section || library.references.some(r => r.id === id) ? <p.InspirationPage section={section} detail={id}/> : <NotFound/>); }).catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [access, route, locale]);
  if (access === 'closed') return <NotFound/>;
  if (access === 'open' && page) return page;
  const broken = failed || access === 'failed';
  return <main className="content-page"><SiteHeader language={locale}/><div className="content-hero site-shell" role={broken ? 'alert' : 'status'}><p>{t(broken ? m.failed : m.loading, locale)}</p>{broken && <button type="button" className="content-button" onClick={() => location.reload()}>{t(m.reload, locale)}</button>}</div><SiteFooter language={locale}/></main>;
}
const NotFound = () => <LibraryPage view={{ kind: 'entry', slug: '' }}/>;
