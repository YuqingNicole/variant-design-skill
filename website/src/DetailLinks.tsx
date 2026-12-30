// Where a reference's own page leads besides its related references: the collections it is in and, for a few, a decision topic.
import { t, type Localized } from './i18n/localized';
import { localePath } from './i18n/locale-route';
import { isDraft, showDrafts } from './i18n/translations';
import type { Locale } from './i18n/locales';
import { fileOf } from './reference-library';
import { useVideos } from './videos-access';
import { memberships } from 'virtual:inspiration/collections';
import { collectionsOf } from './collection-links';
import { topicLinks } from './topic-links';
const m = { collections: { zh: '所在合集', en: 'In collections' }, topicGuide: { zh: '怎么做这类页面', en: 'How to build this kind of page' } } satisfies Record<string, Localized>;
export function DetailLinks({ id, locale }: { id: string; locale: Locale }) {
  const whole = useVideos()?.memberships ?? memberships, list = whole ? collectionsOf(whole[locale], id) : (fileOf(id)?.links ?? []).map(([slug, title]) => ({ slug, title })), topic = topicLinks[id];
  return <>
    {list.length > 0 && <section className="insp-related insp-topic insp-collections" aria-labelledby={`collections-${id}`}><h2 id={`collections-${id}`}>{t(m.collections, locale)}</h2>
      <ul>{list.map(c => <li key={c.slug}><a href={localePath(`/collections/${c.slug}`, locale)}>{c.title}</a></li>)}</ul></section>}
    {topic && (showDrafts || !isDraft(topic, locale)) && <section className="insp-related insp-topic" aria-labelledby={`topic-${id}`}><h2 id={`topic-${id}`}>{t(m.topicGuide, locale)}</h2><a href={localePath(`/collections/${topic.slug}`, locale)}>{t(topic.title, locale)}</a></section>}
  </>;
}
