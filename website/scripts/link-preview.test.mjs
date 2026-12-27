import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { parsePreview } from './link-preview.mjs';

test('reads og tags in either attribute order and resolves relative images', () => {
  const html = `<html lang="en-US"><title>Fallback</title><meta content="/og.png" property="og:image"><meta property="og:title" content="Acme &amp; Co"><meta name="description" content="Plain">`;
  assert.deepEqual(parsePreview(html, 'https://acme.com/a/'), { image: 'https://acme.com/og.png', title: 'Acme & Co', description: 'Plain', lang: 'en-US' });
  assert.equal(parsePreview('<meta property=og:image content=https://cdn.a/i.png>', 'https://a.com/').image, 'https://cdn.a/i.png');
});

test('falls back to twitter:image and the page title; no image means no preview', () => {
  assert.deepEqual(parsePreview(`<title>T</title><meta name='twitter:image' content='https://cdn.x/i.jpg'>`, 'https://a.com/'), { image: 'https://cdn.x/i.jpg', title: 'T', description: '', lang: '' });
  assert.equal(parsePreview('<meta property="og:image" content="http://a/i.png"><meta name="twitter:image" content="https://a/t.png">', 'https://a.com/').image, 'https://a/t.png');
  assert.equal(parsePreview('<title>Only text</title>', 'https://a.com/'), null);
  assert.equal(parsePreview('<meta property="og:image" content="http://insecure/i.png">', 'https://a.com/'), null);
});

test('stored previews belong to existing link entries and point at https images, or at our own screenshot with the day it was taken', () => {
  const source = fs.readFileSync(new URL('../src/inspiration-data.ts', import.meta.url), 'utf8');
  const from = source.indexOf('[', source.indexOf('export const inspirationItems = '));
  const items = new Map(JSON.parse(source.slice(from, source.indexOf('\n];', from) + 2)).map(i => [i.id, i]));
  const previews = JSON.parse(fs.readFileSync(new URL('../src/link-previews.json', import.meta.url), 'utf8'));
  for (const [id, p] of Object.entries(previews)) {
    assert.ok(items.has(id) && !items.get(id).post, id);
    if (p.capture) { assert.match(p.image, new RegExp(`^/covers/${id}-[0-9a-f]{8}$`), id); assert.match(p.capture, /^\d{4}-\d{2}-\d{2}$/, id); } else assert.equal(new URL(p.image).protocol, 'https:', id);
    assert.equal(typeof p.lang, 'string', id);
    assert.match(p.fetchedAt, /^\d{4}-\d{2}-\d{2}$/, id);
  }
});
