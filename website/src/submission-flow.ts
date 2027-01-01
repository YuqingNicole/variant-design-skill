import { https, submissionErrors, type Submission } from './submission-model';
// The one-question-at-a-time form on /submit, without its screens: which questions there are and in what order, what a pasted link
// already answers, and the draft kept in this browser. What counts as a valid answer is submission-model.ts's alone.
export const fields = ['url', 'title', 'category', 'media.url', 'media.kind', 'media.poster', 'media.alt', 'notes', 'credit.name', 'credit.url',
  'permission.grantor', 'permission.authority', 'permission.date', 'permission.withdrawal', 'permission.display'] as const;
export type Field = typeof fields[number];
export type Step = 'welcome' | Field | 'review' | 'done';
export type Answers = Partial<Record<Field, string>>;
// `auto`: answers filled from another one that the visitor has not passed yet. Only these may be replaced or withdrawn by a later prefill.
export type Draft = { answers: Answers; auto: Field[]; step: Step };
export const emptyDraft = (): Draft => ({ answers: {}, auto: [], step: 'welcome' });

const parse = (v = '') => { try { return https(v) ? new URL(v) : null; } catch { return null; } };
// A bare address typed by hand gets its https://; anything with a scheme is left for the check to judge.
export const tidyUrl = (v: string) => { const s = v.trim(); return /^[^\s/:?#@]+\.[^\s/:?#@.]{2,}(?:[/?#]\S*)?$/.test(s) ? 'https://' + s : s; };
const notPeople = /^(?:i|home|search|explore|hashtag|intent|share|settings|messages|notifications|compose|login|signup|tos|privacy)$/i;
export function readLink(v?: string): { kind: 'x' | 'threads' | 'web'; host: string; author?: { name: string; url: string } } | null {
  const u = parse(v); if (!u) return null;
  const host = u.hostname.replace(/^(?:www|mobile)\./, ''), first = u.pathname.split('/')[1] ?? '';
  if (host === 'x.com' || host === 'twitter.com') return { kind: 'x', host, ...(/^\w{1,15}$/.test(first) && !notPeople.test(first) ? { author: { name: '@' + first, url: 'https://x.com/' + first } } : {}) };
  if (host === 'threads.net' || host === 'threads.com') return { kind: 'threads', host, ...(/^@[\w.]{1,30}$/.test(first) ? { author: { name: first, url: 'https://www.threads.com/' + first } } : {}) };
  return { kind: 'web', host };
}
// A media address that ends in a known file type says itself what it is, so that question is skipped.
export function fileKind(v?: string): 'image' | 'video' | undefined {
  const path = parse(v)?.pathname ?? '';
  return /\.(?:png|jpe?g|webp|gif|avif|svg)$/i.test(path) ? 'image' : /\.(?:mp4|webm|mov|m4v)$/i.test(path) ? 'video' : undefined;
}

// The visitor's own answer to `field`, and what follows from it.
export function answer(d: Draft, field: Field, value: string): Draft {
  const answers = { ...d.answers, [field]: value }; let auto = d.auto.filter(f => f !== field);
  const fill = (f: Field, v?: string) => {
    if (answers[f]?.trim() && !auto.includes(f)) return;
    auto = auto.filter(x => x !== f);
    if (v) { answers[f] = v; auto.push(f); } else delete answers[f];
  };
  if (field === 'url') { const author = readLink(value)?.author; fill('credit.name', author?.name); fill('credit.url', author?.url); }
  if (field === 'media.url') fill('media.kind', fileKind(value));
  if (field === 'url' || field === 'credit.name') fill('permission.grantor', answers['credit.name']?.trim().slice(0, 120));
  return { ...d, answers, auto };
}
// Passed by the visitor, so it is theirs from now on.
export const confirm = (d: Draft, field: Field): Draft => ({ ...d, auto: d.auto.filter(f => f !== field) });

export const questions = ({ answers, auto }: Draft): Field[] => fields.filter(f => f === 'media.kind' ? !auto.includes(f) : f === 'media.poster' ? answers['media.kind'] === 'video' : true);

export function toSubmission({ answers: a }: Draft, language: 'zh' | 'en', withdrawal: string) {
  const get = (f: Field) => (a[f] ?? '').trim(), video = a['media.kind'] === 'video';
  return { schemaVersion: 1, title: get('title'), url: get('url'), category: get('category'),
    media: { kind: get('media.kind'), url: get('media.url'), ...(video ? { poster: get('media.poster') } : {}), alt: get('media.alt') },
    credit: { name: get('credit.name'), url: get('credit.url') },
    // The usual way to withdraw is offered as text to edit; it is kept in the draft only once changed, so it follows the page's language.
    permission: { grantor: get('permission.grantor'), authority: get('permission.authority'), date: get('permission.date'), withdrawal: (a['permission.withdrawal'] ?? withdrawal).trim(), display: a['permission.display'] === 'yes' },
    notes: get('notes'), language } as Submission;
}
export const openQuestion = (d: Draft): Field | undefined => { const wrong = submissionErrors(toSubmission(d, 'en', '-')); return fields.find(f => wrong.includes(f)); };
export const isWrong = (d: Draft, field: Field) => submissionErrors(toSubmission(d, 'en', '-')).includes(field);

// Where Continue leads. An answer changed from the review goes straight back there, unless the change opened another question.
export function nextStep(d: Draft, editing: boolean): Step {
  if (editing) return openQuestion(d) ?? 'review';
  if (d.step === 'welcome') return questions(d)[0];
  return questions(d).find(f => fields.indexOf(f) > fields.indexOf(d.step as Field)) ?? openQuestion(d) ?? 'review';
}
export function previousStep(d: Draft): Step {
  const list = questions(d), at = d.step === 'review' ? fields.length : fields.indexOf(d.step as Field);
  return list.filter(f => fields.indexOf(f) < at).at(-1) ?? 'welcome';
}

// Only in this browser, and only until the draft is taken to GitHub or cleared (the privacy page lists it).
export const draftKey = 'variant-submission-draft';
export function readDraft(text: string | null): Draft | null {
  try {
    const d = JSON.parse(text ?? 'null'), known = (f: unknown): f is Field => fields.includes(f as Field); if (!d || typeof d.answers !== 'object' || !d.answers) return null;
    const answers = Object.fromEntries(Object.entries(d.answers).filter(([k, v]) => known(k) && typeof v === 'string')) as Answers;
    const draft: Draft = { answers, auto: Array.isArray(d.auto) ? d.auto.filter((f: unknown) => known(f) && answers[f]) : [], step: 'welcome' };
    draft.step = d.step === 'review' ? openQuestion(draft) ?? 'review' : known(d.step) ? questions(draft).includes(d.step) || d.step === 'media.kind' ? d.step : openQuestion(draft) ?? 'review' : 'welcome';
    return draft;
  } catch { return null; }
}
export const loadDraft = () => { try { return readDraft(localStorage.getItem(draftKey)); } catch { return null; } };
export function keepDraft(d: Draft) {
  try { if (d.step === 'done' || !Object.keys(d.answers).length) localStorage.removeItem(draftKey); else localStorage.setItem(draftKey, JSON.stringify(d)); } catch { /* private mode or full: the form still works, only a reload forgets */ }
}
