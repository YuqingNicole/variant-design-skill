import test from 'node:test';
import assert from 'node:assert/strict';
import { importTs } from './ts-module.mjs';
const { addTerm, removeTerm, parseTerms, mergeTerms, missingTable, accountMax } = await importTs(new URL('../src/search-history-list.ts', import.meta.url).pathname);

test('a search is trimmed and put first, repeats (any case) move up instead of doubling, and one character is not kept', () => {
  assert.deepEqual(addTerm([], '  Dark  hero '), ['Dark hero']);
  assert.deepEqual(addTerm(['pricing', 'Dark'], 'dark'), ['dark', 'pricing']);
  const list = ['pricing'];
  assert.equal(addTerm(list, ' '), list);
  assert.equal(addTerm(list, 'a'), list);
  assert.deepEqual(addTerm(list, '深色'), ['深色', 'pricing'], 'two Chinese characters are a search');
  assert.equal(addTerm([], 'x'.repeat(300))[0].length, 100);
});

test('the list keeps the newest twenty', () => {
  let list = [];
  for (let i = 0; i < 25; i++) list = addTerm(list, `term ${i}`);
  assert.equal(accountMax, 20);
  assert.equal(list.length, 20);
  assert.equal(list[0], 'term 24');
  assert.equal(list.at(-1), 'term 5');
});

test('removing matches any case and leaves the rest in order', () => {
  assert.deepEqual(removeTerm(['Linear', 'dark', 'pricing'], 'DARK'), ['Linear', 'pricing']);
});

test('an account row is read as a clean list whatever it holds', () => {
  assert.deepEqual(parseTerms(null), []);
  assert.deepEqual(parseTerms({ terms: ['a'] }), []);
  assert.deepEqual(parseTerms(['Dark', 3, 'dark', ' x ', ' pricing ']), ['Dark', 'pricing']);
  assert.equal(parseTerms(Array.from({ length: 30 }, (_, i) => `t${i}`)).length, 20);
});

test('first sign-in: the account list comes first, then this browser\'s searches it lacks, still at most twenty', () => {
  assert.deepEqual(mergeTerms(['Linear', 'dark'], ['DARK', 'pricing', 'a']), ['Linear', 'dark', 'pricing']);
  assert.equal(mergeTerms(Array.from({ length: 15 }, (_, i) => `a${i}`), Array.from({ length: 15 }, (_, i) => `b${i}`)).length, 20);
});

test('a missing table (migration not run) is told apart from other errors', () => {
  assert.equal(missingTable({ code: 'PGRST205', message: "Could not find the table 'public.search_history' in the schema cache" }), true);
  assert.equal(missingTable({ code: '42P01', message: 'relation "public.search_history" does not exist' }), true);
  assert.equal(missingTable({ message: 'Failed to fetch' }), false);
  assert.equal(missingTable(null), false);
});
