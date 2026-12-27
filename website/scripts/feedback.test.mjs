import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { importTs } from './ts-module.mjs';
const { checkFeedback, feedbackBody, sendFeedback, messageLimits } = await importTs(fileURLToPath(new URL('../src/feedback.ts', import.meta.url)));

test('a message needs 5 to 2000 characters after trimming, counted as the database counts them', () => {
  for (const text of ['', '    ', 'abcd', '  abcd \n', '👍👍👍👍']) assert.deepEqual(checkFeedback(text, ''), { message: 'short' }, JSON.stringify(text));
  for (const text of ['abcde', '页面打不开', '👍'.repeat(5), 'x'.repeat(2000), ` ${'👍'.repeat(2000)}\n`]) assert.deepEqual(checkFeedback(text, ''), {});
  assert.deepEqual(checkFeedback('x'.repeat(2001), ''), { message: 'long' });
});

test('the email may be left out, but one that is typed has to be an address', () => {
  for (const email of ['', '  ', 'a@b.co', ' reader@example.test ']) assert.deepEqual(checkFeedback('hello', email), {}, email);
  for (const email of ['reader', 'a@b', 'a b@c.co', '@b.co', `${'a'.repeat(320)}@b.co`]) assert.deepEqual(checkFeedback('hello', email), { email: 'email' }, email);
  assert.deepEqual(checkFeedback('', 'reader'), { message: 'short', email: 'email' });
});

test('the request carries the message, the email, the path and the language, and nothing else', () => {
  assert.deepEqual(feedbackBody({ message: ' hello \n', email: ' ', path: '/docs', language: 'en' }), { p_message: 'hello', p_email: null, p_path: '/docs', p_language: 'en' });
  assert.equal(feedbackBody({ message: 'hello', email: ' a@b.co ', path: '/', language: 'zh' }).p_email, 'a@b.co');
});

test('without a project the request is refused, so the form shows its error', async () => {
  await assert.rejects(sendFeedback({ message: 'hello', email: '', path: '/', language: 'en' }), /not_configured/);
});

test('the form and the table have the same message limits', () => {
  const sql = fs.readFileSync(new URL('../../supabase/migrations/20261227000000_feedback.sql', import.meta.url), 'utf8');
  assert.ok(sql.includes(`char_length(message) between ${messageLimits.min} and ${messageLimits.max}`));
});
