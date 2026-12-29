// The same editorial reading for the detail, the copied brief and the public skill feed.
import { noteBlocks } from './card-text';
import { t, type Localized } from './i18n/localized';
import type { Locale } from './i18n/locales';
import { isDraft, type Translations } from './i18n/translations';
import { isOwnerOnly } from './inspiration-sections';

// The literal library widens status fields to strings. Read only the validated draft flag.
type Entry = { id:string; source:string; category:string; tag:string; kind?:string; focus:Localized; application:Localized };
type Review = { translations?:Translations };
export const shareable = (item:Entry, locale:Locale) =>
  item.source==='link-only' && !isOwnerOnly(item) && !isDraft(item as Review,locale);
export const detailLink = (id:string, locale:Locale) =>
  `https://variantdesign.xyz${locale==='zh'?'/zh':''}/inspiration/${id}`;

export function supplement(item:Entry, locale:Locale, drafts=false) {
  const study=(item as {study?:Review & {takeaway:Localized}}).study;
  return study && (drafts || !isDraft(study,locale)) ? t(study.takeaway,locale) : null;
}

export function reading(item:Entry, locale:Locale, drafts=false) {
  const focus=t(item.focus,locale), blocks=noteBlocks(focus,locale);
  return { idea:blocks?.[0].body ?? focus, elements:blocks?.[1].body, technique:supplement(item,locale,drafts) ?? blocks?.[2].body ?? null, application:t(item.application,locale) };
}
