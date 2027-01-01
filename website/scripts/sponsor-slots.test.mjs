import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { readLibrary } from './inspiration-split.mjs';
const slots = JSON.parse(fs.readFileSync(new URL('../src/sponsor-slots.json', import.meta.url), 'utf8'));
const day = /^\d{4}-\d{2}-\d{2}$/;

// The rules on /sponsor: labelled, relevant, no hidden tracking. A booked placement is data, so the data is checked.
test('every booked sponsor slot is a dated, bilingual, https placement', () => {
  assert.ok(Array.isArray(slots));
  assert.equal(new Set(slots.map(s => s.id)).size, slots.length);
  for (const s of slots) {
    assert.match(s.from, day); assert.match(s.until, day); assert.ok(s.from < s.until, `${s.id} runs backwards`);
    assert.ok(s.brand?.trim(), `${s.id} brand`);
    for (const key of ['title', 'text']) { assert.ok(s[key]?.zh?.trim() && s[key]?.en?.trim(), `${s.id} ${key} needs both languages`); }
    assert.match(s.url, /^https:\/\//);
    assert.ok(['cases', 'home', undefined].includes(s.placement), `${s.id} placement`);
    // Our own file: a picture on the sponsor's server would tell it who is reading.
    if (s.image) { assert.match(s.image.src, /^\/(?!\/)/); assert.ok(s.image.width > 0 && s.image.height > 0, `${s.id} image size`); assert.ok(s.image.alt?.zh && s.image.alt?.en, `${s.id} image alt`); }
  }
});

// The real card, rendered from a sample booking that never ships.
const booking = { id: 'sample', placement: 'home', brand: 'Acme', title: { zh: '样品', en: 'Sample' }, text: { zh: '一句话。', en: 'One line.' }, url: 'https://example.com/', from: '2020-01-01', until: '2999-01-01', image: { src: '/sample.png', width: 1600, height: 1000, alt: { zh: '样品图', en: 'Sample picture' } } };
test('a booking fills only its own place, and the home card is labelled and linked as sponsored', async () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const vite = await createServer({ root, configFile: false, logLevel: 'error', appType: 'custom', server: { middlewareMode: true, hmr: false, ws: false, watch: null }, optimizeDeps: { noDiscovery: true, include: [] }, esbuild: { jsx: 'automatic' } });
  try {
    const { activeSponsorSlot, sponsoredNow } = await vite.ssrLoadModule('/src/sponsor-slots.ts'), { HomeSponsor } = await vite.ssrLoadModule('/src/HomeSponsor.tsx');
    const { renderToStaticMarkup } = await import('react-dom/server'), { createElement } = await import('react');
    const { placement, ...old } = booking, on = (where, list, day = '2026-12-27') => activeSponsorSlot(where, day, list)?.id;
    assert.equal(on('home', [booking]), 'sample'); assert.equal(on('cases', [booking]), undefined);
    assert.equal(on('cases', [old]), 'sample', 'a record without a placement is for the cases grid'); assert.equal(on('home', [old]), undefined);
    assert.equal(on('home', [booking], '2999-01-01'), undefined, '`until` is exclusive');
    // An entry's own flag: wide until its day and no longer.
    assert.equal(sponsoredNow({}), false);
    assert.deepEqual(['2026-12-31', '2027-01-31', '2027-02-01'].map(d => sponsoredNow({ sponsored: { until: '2027-02-01' } }, d)), [true, true, false]);
    const html = (language, slots) => renderToStaticMarkup(createElement(HomeSponsor, { language, slots }));
    for (const [language, label, title] of [['zh', '赞助', '样品'], ['en', 'Sponsored', 'Sample']]) {
      const card = html(language, [booking]);
      assert.match(card, /<a [^>]*href="https:\/\/example\.com\/" target="_blank" rel="sponsored noopener noreferrer"/);
      assert.ok(card.includes(`<small><span>${label}</span>`)); assert.ok(card.includes(`<b>${title}</b>`)); assert.ok(card.includes('width="1600" height="1000"'));
      const house = html(language, []);
      assert.ok(house.includes(`href="${language === 'zh' ? '/zh' : ''}/sponsor"`)); assert.ok(house.includes(`<small><span>${label}</span>`)); assert.doesNotMatch(house, /rel=|target=/);
    }
  } finally { await vite.close(); }
});

// The flag on a library entry (src/sponsor-slots.ts): the only way a card may be wider than the others.
test('every sponsored flag in the library has its last day', () => {
  for (const r of readLibrary().items) if ('sponsored' in r) assert.match(r.sponsored?.until ?? '', day, r.id);
});
