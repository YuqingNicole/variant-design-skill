// Entry pages that link to a published decision topic (src/topics.ts): one or two of the examples a topic is built on, never every
// card. Kept apart from topics.ts because the detail page ships with the home bundle and needs only these lines; topics.test.mjs
// checks each link against its topic (marked ready, uses this entry, same title and the same English translation status).
import type { Translations } from './i18n/translations';
export type TopicLink = { slug: string; title: { zh: string; en: string }; translations?: Translations };
const pricing: TopicLink = { slug: 'saas-pricing-page-examples', translations: { en: { status: 'draft' } },
  title: { zh: 'SaaS 定价页怎么做：四种信息结构和六个真实案例', en: 'SaaS pricing page examples: four information structures, six real pages' } };
export const topicLinks: Record<string, TopicLink> = { 'linear-pricing': pricing, 'vercel-pricing': pricing };
