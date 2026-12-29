import assert from 'node:assert/strict';
import fs from 'node:fs';
import { after, beforeEach, test } from 'node:test';
import { allowed, choiceKey, parseChoice, policy, readChoice, refused, saveChoice, savedEvent } from '../src/choices.ts';

const kept = new Map(), sent = [];
let blocked = false;
const storage = { getItem: k => { if (blocked) throw new Error('blocked'); return kept.get(k) ?? null; }, setItem: (k, v) => { if (blocked) throw new Error('blocked'); kept.set(k, v); } };
const define = (name, value) => Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
const before = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
define('localStorage', storage); define('dispatchEvent', e => sent.push(e.type));
beforeEach(() => { blocked = false; kept.clear(); saveChoice({ usage: false, marketing: false }); kept.clear(); sent.length = 0; define('navigator', {}); });
after(() => Object.defineProperty(globalThis, 'navigator', before));

test('nothing optional is allowed before an answer, and each category follows its own switch after it', () => {
  assert.equal(readChoice(), null); assert.deepEqual([allowed('usage'), allowed('marketing')], [false, false]);
  saveChoice({ usage: true, marketing: false });
  assert.deepEqual(sent, [savedEvent]); assert.deepEqual([allowed('usage'), allowed('marketing')], [true, false]);
  saveChoice({ usage: false, marketing: false }); assert.deepEqual([allowed('usage'), allowed('marketing')], [false, false]);
  assert.deepEqual(JSON.parse(kept.get(choiceKey)), { policy, usage: false, marketing: false }, 'the answer holds no date or identifier');
});

test('an answer to another policy version, or anything malformed, counts as no answer', () => {
  for (const raw of [null, '', '{', 'null', '1', '{}', JSON.stringify({ policy: policy - 1, usage: true, marketing: true }), JSON.stringify({ policy, usage: 'yes', marketing: true }), JSON.stringify({ policy, usage: true })]) assert.equal(parseChoice(raw), null, String(raw));
});

test('Global Privacy Control and Do Not Track decline, even after an accept', () => {
  saveChoice({ usage: true, marketing: true });
  for (const signal of [{ globalPrivacyControl: true }, { doNotTrack: '1' }]) { define('navigator', signal); assert.equal(refused(), true); assert.deepEqual([allowed('usage'), allowed('marketing')], [false, false]); }
  for (const none of [{}, { globalPrivacyControl: false, doNotTrack: null }, { doNotTrack: '0' }, { doNotTrack: 'unspecified' }]) { define('navigator', none); assert.equal(refused(), false); assert.equal(allowed('usage'), true); }
});

test('with storage blocked the answer lasts for the page', () => {
  blocked = true; assert.equal(allowed('usage'), false);
  saveChoice({ usage: true, marketing: false }); assert.deepEqual([allowed('usage'), allowed('marketing')], [true, false]);
});

test('every request that measures is behind the choice, and the privacy page names the key', () => {
  const read = f => fs.readFileSync(new URL(`../src/${f}`, import.meta.url), 'utf8');
  assert.match(read('tally.ts'), /if \(!config \|\| !allowed\(categories\[event\]\)\) return;/);
  assert.match(read('search-stats.ts'), /\|\| !allowed\('usage'\)\) return;/);
  assert.ok(read('PrivacyPage.tsx').includes(`\`${choiceKey}\``));
  // Only these two files may call a counting function of the database.
  const callers = fs.readdirSync(new URL('../src/', import.meta.url)).filter(f => /\.tsx?$/.test(f) && /count_event|log_search/.test(read(f).replace(/\/\/.*$/gm, '')));
  assert.deepEqual(callers.sort(), ['search-stats.ts', 'tally.ts']);
});
