import { t, type Localized } from './i18n/localized';
import type { Locale } from './i18n/locales';
import type { VideoType } from './inspiration-sections';
// What the Videos page shows when nothing matches: the query, and the types to try instead. In the owner's file (videos-part.ts),
// because no other page shows it.
const m = { noMatches: { zh: '没有匹配结果。试试其他关键词或专题。', en: 'No matches. Try another query or topic.' }, hint: { zh: '换个词试试，或选一个类型：', en: 'Try another word, or pick a type:' }, clear: { zh: '清除筛选', en: 'Clear filters' } } satisfies Record<string, Localized>;
const noMatch = { zh: (q: string) => `没有找到「${q}」`, en: (q: string) => `No videos match “${q}”` };
export function VideosEmpty({ language, query, types, onType, onClear }: { language: Locale; query: string; types: (VideoType & { count: number })[]; onType: (id: string) => void; onClear: () => void }) {
  return <div className="inspiration-empty" role="status">
    <p className="insp-empty-title">{query ? noMatch[language](query) : t(m.noMatches, language)}</p><p>{t(m.hint, language)}</p>
    <ul className="insp-empty-types">{types.map(v => <li key={v.id}><button type="button" onClick={() => onType(v.id)}>{t(v.name, language)} <small>{v.count}</small></button></li>)}</ul>
    <div className="insp-empty-actions"><button type="button" onClick={onClear}>{t(m.clear, language)}</button></div>
  </div>;
}
