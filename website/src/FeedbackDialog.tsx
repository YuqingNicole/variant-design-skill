import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { Language } from './direction-engine';
import { t, type Localized } from './i18n/localized';
import { localePath } from './i18n/locale-route';
import { checkFeedback, messageLimits, sendFeedback } from './feedback';
import { pagePath } from './tally';
// Loaded by FeedbackButton.tsx on the first press. The frame, fields and buttons are the sign-in dialog's (account.css); what is new
// is in site-system.css beside the button, so this chunk brings no stylesheet.
const issues = 'https://github.com/YuqingNicole/variant-design-skill/issues/new';
const m = {
  title: { zh: '反馈', en: 'Feedback' },
  lead: { zh: '哪里不好用、少了什么、想看什么，都可以写。', en: 'Tell us what does not work, what is missing or what you would like to see.' },
  message: { zh: '想说什么', en: 'Your message' },
  email: { zh: '邮箱（可不填，想收到回复时留）', en: 'Email (optional, if you want a reply)' },
  short: { zh: `请至少写 ${messageLimits.min} 个字。`, en: `Please write at least ${messageLimits.min} characters.` },
  long: { zh: `最多 ${messageLimits.max} 个字，请删短一些。`, en: `The limit is ${messageLimits.max} characters. Please shorten it.` },
  badEmail: { zh: '这个邮箱地址不完整。', en: 'This email address is not complete.' },
  note: { zh: '会一并发送当前页面的地址和语言。内容不公开。', en: 'The address and language of this page are sent along. Nothing is published.' },
  privacy: { zh: '隐私说明', en: 'Privacy' },
  send: { zh: '发送', en: 'Send' },
  sending: { zh: '正在发送…', en: 'Sending…' },
  sent: { zh: '已收到，谢谢。', en: 'Received. Thank you.' },
  failed: { zh: '没有发送成功，你写的内容还在。可以稍后再试，或者在 GitHub 上开一个 Issue（公开的，不要写邮箱）。', en: 'That did not go through; your text is still here. Try again later, or open an issue on GitHub (it is public, so leave your email out).' },
  github: { zh: '打开 GitHub Issue', en: 'Open a GitHub issue' },
  close: { zh: '关闭', en: 'Close' },
} satisfies Record<string, Localized>;

export function FeedbackDialog({ language, open, onClose }: { language: Language; open: boolean; onClose: () => void }) {
  const l = (k: keyof typeof m) => t(m[k], language);
  const ref = useRef<HTMLDialogElement>(null), text = useRef<HTMLTextAreaElement>(null), mail = useRef<HTMLInputElement>(null), trap = useRef<HTMLInputElement>(null), done = useRef<HTMLButtonElement>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle'), [wrong, setWrong] = useState<ReturnType<typeof checkFeedback>>({});
  useEffect(() => { const d = ref.current; if (open && d && !d.open) { d.showModal(); text.current?.focus(); } }, [open]);
  // The pressed button is gone once the message is sent; focus moves to the one that closes the dialog.
  useEffect(() => { if (status === 'sent') done.current?.focus(); }, [status]);
  const close = () => ref.current?.close();
  async function submit(event: FormEvent) {
    event.preventDefault(); if (status === 'sending') return;
    const message = text.current!.value, email = mail.current!.value, found = checkFeedback(message, email);
    setWrong(found);
    if (found.message || found.email) { setStatus('idle'); (found.message ? text : mail).current!.focus(); return; }
    // A hidden field people never see; scripts that fill every field get a quiet "received" and nothing is stored.
    if (trap.current!.value) { setStatus('sent'); return; }
    // The fields are read-only meanwhile, so nothing typed after this is lost when the form goes.
    setStatus('sending');
    try { await sendFeedback({ message, email, path: pagePath(), language }); setStatus('sent'); } catch { setStatus('failed'); }
  }
  // Closing after a sent message starts the next one empty; otherwise the text stays for when the dialog is opened again.
  return <dialog ref={ref} className="account-dialog feedback-dialog" aria-labelledby="feedback-title" onClose={() => { if (status === 'sent') { setStatus('idle'); setWrong({}); } onClose(); }}>
    <button type="button" className="account-close" onClick={close} aria-label={l('close')}><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round"/></svg></button>
    <h2 id="feedback-title">{l('title')}</h2>
    {status === 'sent' ? <><p className="account-sent" role="status">{l('sent')}</p><button ref={done} type="button" className="account-secondary" onClick={close}>{l('close')}</button></>
      : <form method="post" noValidate onSubmit={submit}>
        <p>{l('lead')}</p>
        <label htmlFor="feedback-message">{l('message')}</label>
        <textarea ref={text} id="feedback-message" rows={5} required readOnly={status === 'sending'} aria-invalid={!!wrong.message} aria-describedby={wrong.message && 'feedback-message-error'} onChange={() => { if (wrong.message) setWrong({ email: wrong.email }); }}/>
        {wrong.message && <p className="feedback-error" id="feedback-message-error" role="alert">{l(wrong.message)}</p>}
        <label htmlFor="feedback-email">{l('email')}</label>
        <input ref={mail} id="feedback-email" type="email" autoComplete="email" readOnly={status === 'sending'} aria-invalid={!!wrong.email} aria-describedby={wrong.email && 'feedback-email-error'} onChange={() => { if (wrong.email) setWrong({ message: wrong.message }); }}/>
        {wrong.email && <p className="feedback-error" id="feedback-email-error" role="alert">{l('badEmail')}</p>}
        <label className="sponsor-inquiry-trap" aria-hidden="true">Website<input ref={trap} name="website" tabIndex={-1} autoComplete="off"/></label>
        {status === 'failed' && <p className="account-error" role="alert">{l('failed')} <a href={issues} target="_blank" rel="noreferrer">{l('github')}</a></p>}
        <button type="submit" className="account-primary" aria-disabled={status === 'sending'}>{l(status === 'sending' ? 'sending' : 'send')}</button>
        <p className="account-privacy">{l('note')} <a href={localePath('/privacy', language)}>{l('privacy')}</a></p>
      </form>}
  </dialog>;
}
