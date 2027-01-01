import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { agreement, format, screenItem, designPostPrompt, run, SCREENABLE, rescore } from './benchmark.mjs';
import { pickMedia, pickPhoto, fromFxtwitter } from './x-media.mjs';
import { VETOES, CALIBRATION, RUBRICS, familyOf } from './screening-rubric.mjs';

const setFile = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../content/benchmark.json');

test('the benchmark set holds labelled design and video items, with draft labels the owner can correct and confirmed owner decisions', async () => {
  const { items } = JSON.parse(await fs.readFile(setFile, 'utf8'));
  assert.equal(new Set(items.map(i => i.id)).size, items.length, 'ids are unique');
  assert.deepEqual(['design', 'product', 'video'].map(k => items.filter(i => i.rubric === k).length), [192, 54, 96]);
  // The gallery run of 2026-12-31 (#580): LIFE Magazine accepted; no veto expected.
  assert.deepEqual(items.filter(i => i.labelSource === 'owner 2027-01-01 (review band, #580 gallery run)').map(i => [i.id, i.rubric, i.label, i.labelStatus, i.expected]), [['site-minimalgallery-new-life-com', 'design', 'accept', 'confirmed', undefined]]);
  // Profile-type material is no longer collected (owner, 2026-12-30): four published accepts whose subject is one person's own site are scope
  // rejects now. The owner named the meadow site; the rest are our reading of the rule, so they stay drafts.
  const profile = items.filter(i => i.labelSource === 'owner 2026-12-30 (profile-type material is no longer collected)');
  assert.equal(profile.length, 4);
  // Studio and agency homepages stay collected (same day), so the ones the owner accepted are still accepts.
  for (const id of ['minimalgallery-openinghours-studio', 'onepagelove-geoform-co', 'minimalgallery-callmelord-com', 'csswinner-lemma-studio', 'minimalgallery-figaro-work', 'minimalgallery-kaanarchitecten-com']) assert.deepEqual([items.find(i => i.id === `site-${id}`).label, items.find(i => i.id === `site-${id}`).expected], ['accept', undefined], id);
  assert.ok(profile.every(i => i.rubric === 'design' && i.label === 'reject' && i.expected.vetoes.join() === 'profile' && /not a quality reject \(was accept/.test(i.basis)));
  assert.deepEqual(profile.filter(i => i.labelStatus === 'confirmed').map(i => i.id), ['x-2108095076929085510']);
  assert.deepEqual(profile.filter(i => i.calibration).map(i => i.id).sort(), ['site-minimalgallery-glebich-com', 'x-2108095076929085510']);
  // The gallery run of 2026-12-29 (#561): FIGARO accepted for its arc of frames, Lorenzo Dossi rejected as a familiar portfolio; no veto expected.
  assert.deepEqual(items.filter(i => i.labelSource === 'owner 2026-12-29 (review band, #561 gallery run)').map(i => [i.id, i.rubric, i.label, i.labelStatus, i.expected]), [['site-minimalgallery-figaro-work', 'design', 'accept', 'confirmed', undefined], ['site-onepagelove-lorenzodossi-com', 'design', 'reject', 'confirmed', undefined]]);
  // The gallery run of 2026-12-28 (#552): Folk Kombucha accepted (the pill over its logo is a third-party widget), Andika Dwi Saputra rejected; no veto expected.
  assert.deepEqual(items.filter(i => i.labelSource === 'owner 2026-12-28 (review band, #552 gallery run)').map(i => [i.id, i.rubric, i.label, i.labelStatus, i.expected]), [['site-siiimple-folkkombucha-dk', 'design', 'accept', 'confirmed', undefined], ['site-onepagelove-andikadevs-space', 'design', 'reject', 'confirmed', undefined]]);
  // The weekly X run of 2026-12-28 (#548): the seat-battle short accepted; the other three held shorts rejected on the owner's reasons, no veto expected.
  assert.deepEqual(items.filter(i => i.labelSource === 'owner 2026-12-28 (review band, #548 weekly X run)').map(i => [i.candidate.handle, i.rubric, i.label, i.labelStatus, i.expected]), [['PUNPUNinuhime', 'video', 'accept', 'confirmed', undefined], ['MetacoGen', 'video', 'reject', 'confirmed', undefined], ['bigoma_x', 'video', 'reject', 'confirmed', undefined], ['The_3spy_Studio', 'video', 'reject', 'confirmed', undefined]]);
  // The weekly X run of 2026-12-27 (#533): the held fox-farmer short rejected by the owner on quality (unclear ending), so no veto is expected.
  assert.deepEqual(items.filter(i => i.labelSource === 'owner 2026-12-27 (review band, #533 weekly X run)').map(i => [i.candidate.handle, i.rubric, i.label, i.labelStatus, i.expected]), [['iiamjeph', 'video', 'reject', 'confirmed', undefined]]);
  // The #526 re-screen of the 403 week (owner 2026-12-26): both held X shorts rejected as promo (a large tool logo, a post praising the models).
  assert.deepEqual(items.filter(i => i.labelSource === 'owner 2026-12-26 (review band, #526 re-screen)').map(i => [i.candidate.handle, i.rubric, i.label, i.labelStatus, i.expected.vetoes.join()]), [['PUNPUNinuhime', 'video', 'reject', 'confirmed', 'promo'], ['LucBerkefeld', 'video', 'reject', 'confirmed', 'promo']]);
  // Design-motion batch 9 (#494, owner 2026-12-16): 雪 accepted from the held accepts; the other five held accepts and the nine review-band rows rejected.
  assert.deepEqual(['held accepts', 'review band'].map(b => items.filter(i => i.labelSource === `owner 2026-12-16 (${b}, design-motion batch 9)`).map(i => i.label).sort().join()), ['accept,reject,reject,reject,reject,reject', Array(9).fill('reject').join()]);
  // Design-motion batch 10 (#497, owner 2026-12-16): 煮るヴァーナ and 恍惚 accepted from the held accepts, the other four rejected; the published
  // GPT-made dark mode toggle taken back as a model output showcase, scored on the product rubric.
  assert.deepEqual(items.filter(i => i.labelSource === 'owner 2026-12-16 (held accepts, design-motion batch 10)').map(i => [i.candidate.handle, i.rubric, i.label]), [['pocadama_poca', 'design', 'accept'], ['nishi024_', 'design', 'accept'], ['desdivj', 'product', 'reject'], ['its_sasikanth', 'product', 'reject'], ['XAFODIAN', 'design', 'reject'], ['ichika_czn', 'design', 'reject']]);
  assert.deepEqual(['rubric', 'label', 'labelStatus', 'labelSource'].map(k => items.find(i => i.id === 'x-2131776178218561556')[k]), ['product', 'reject', 'confirmed', 'owner 2026-12-16 (takedown, design-motion batch 10)']);
  // The filmed-video audit (owner 2026-12-16): five posts whose video is phone or camera footage (a process filmed at a desk, prints held up,
  // tilted or flipped by hand) taken down as confirmed rejects with the new filmed veto expected; the lenticular poster is its calibration item.
  const filmed = items.filter(i => i.labelSource === 'owner 2026-12-16 (takedown: filmed footage)');
  assert.deepEqual(filmed.map(i => i.candidate.handle), ['JamesJeanArt', 'posterlad', 'touhubook', 'yone_ru', 'aosorayuri24']);
  assert.ok(filmed.every(i => i.rubric === 'design' && i.label === 'reject' && i.labelStatus === 'confirmed' && i.expected.vetoes.join() === 'filmed'));
  assert.deepEqual(filmed.filter(i => i.calibration).map(i => i.candidate.handle), ['posterlad']);
  // The audit's unsure list (owner 2026-12-17): five more filmed posts taken down, two of them kept by the owner on 2026-12-12 and one accepted
  // on 2026-12-11 before the rule existed; the BayCurrent walkthrough kept as a confirmed accept (the Ferrari interior already was one).
  const filmed2 = items.filter(i => i.labelSource === 'owner 2026-12-17 (takedown: filmed footage)');
  assert.deepEqual(filmed2.map(i => i.candidate.handle), ['Jakubantalik', 'meylin_room', 'freshnfits', '____foxy____', 'okaphotoart']);
  assert.ok(filmed2.every(i => i.rubric === 'design' && i.label === 'reject' && i.labelStatus === 'confirmed' && i.expected.vetoes.join() === 'filmed' && !i.calibration));
  assert.deepEqual(items.filter(i => i.labelSource === 'owner 2026-12-17 (filmed-video audit: kept)').map(i => [i.candidate.handle, i.rubric, i.label, i.labelStatus]), [['daijimachine', 'design', 'accept', 'confirmed']]);
  assert.deepEqual(['label', 'labelStatus'].map(k => items.find(i => i.id === 'x-2020850857819205700')[k]), ['accept', 'confirmed']);
  // #496 gallery run review band (owner 2026-12-16): Julie Richoz and Equinox rejected as common patterns with no memorable idea; Aveen stays.
  assert.deepEqual(items.filter(i => i.labelSource === 'owner 2026-12-16 (review band, #496 gallery run)').map(i => [i.candidate.title, i.label, i.labelStatus, !!i.expected]), [['Julie Richoz', 'reject', 'confirmed', false], ['Equinox', 'reject', 'confirmed', false]]);
  // Owner 2026-12-21 (#500-#503): Kashiko's CapCut campaign short taken down as promo; three held X videos and four held gallery sites rejected.
  assert.deepEqual(['rubric', 'label', 'labelStatus', 'labelSource'].map(k => items.find(i => i.id === 'x-2133323415692198053')[k]).concat([items.find(i => i.id === 'x-2133323415692198053').expected.vetoes]), ['video', 'reject', 'confirmed', 'owner 2026-12-21 (takedown: tool campaign)', ['promo']]);
  assert.deepEqual(items.filter(i => i.labelSource === 'owner 2026-12-21 (review band, #500 daily X run and the #501/#503 gallery runs)').map(i => [i.candidate.handle ?? i.candidate.title, i.rubric, i.label, i.labelStatus, !!i.expected]), [['MetacoGen', 'video', 'reject', 'confirmed', false], ['hero_you__key', 'video', 'reject', 'confirmed', false], ['__Ozioma', 'video', 'reject', 'confirmed', false], ['Vale.Rocks', 'design', 'reject', 'confirmed', false], ['Nick Fouquet', 'design', 'reject', 'confirmed', false], ['Format-3', 'design', 'reject', 'confirmed', false], ['The Hapax', 'design', 'reject', 'confirmed', false]]);
  // Owner 2026-12-24 (#504, #508, #510, #514): six held rows decided, This Man's Life the only accept.
  assert.deepEqual(items.filter(i => i.labelSource === 'owner 2026-12-24 (review band, #504, #508, #510 and #514)').map(i => [i.candidate.handle ?? i.candidate.title, i.rubric, i.label, i.labelStatus, !!i.expected]), [['Meyers', 'design', 'reject', 'confirmed', false], ['hinoki_kikiki', 'design', 'reject', 'confirmed', false], ['michaelmicasso', 'design', 'reject', 'confirmed', false], ['This Man’s Life Archive', 'design', 'accept', 'confirmed', false], ['Mario Alcalá', 'design', 'reject', 'confirmed', false], ['Stratejinji', 'design', 'reject', 'confirmed', false]]);
  // Owner 2026-12-25 (#516 gallery run, applied in #517): all five held sites rejected.
  assert.deepEqual(items.filter(i => i.labelSource === 'owner 2026-12-25 (review band, #516 gallery run)').map(i => [i.candidate.title, i.rubric, i.label, i.labelStatus]).sort(), ['Filip Zrnzević', 'Greenlock', 'Híbrido', 'One. by Humanise Digital', 'Tom Mussak'].map(t => [t, 'design', 'reject', 'confirmed']));
  assert.deepEqual(items.filter(i => i.labelSource === 'owner 2026-12-26 (review band, #517 re-capture)').map(i => [i.id, i.label, i.labelStatus]), [['site-csswinner-shiki-v2-4cs-ad-co-jp', 'reject', 'confirmed'], ['site-siiimple-pierre-io', 'reject', 'confirmed']]);
  // Owner 2026-12-26: the four X rows held under the old thresholds, all under the reject lines of #519.
  assert.deepEqual(items.filter(i => i.labelSource === 'owner 2026-12-26 (review band, held under the old thresholds)').map(i => [i.candidate.handle, i.rubric, i.label, i.labelStatus]), [['byaiden_vu', 'video'], ['MiraMusic_AI', 'video'], ['MetacoGen', 'video'], ['KarimBeyrouti', 'design']].map(r => [...r, 'reject', 'confirmed']));
  for (const i of items) {
    assert.ok(['accept', 'review', 'reject'].includes(i.label), i.id);
    assert.ok(['draft', 'confirmed'].includes(i.labelStatus), i.id);
    assert.ok(['x', 'site', 'vimeo', 'bilibili', 'behance', 'xiaohongshu'].includes(i.source) && i.candidate && i.basis, i.id);
    for (const v of i.expected?.vetoes ?? []) assert.ok(VETOES.some(x => x.code === v && x.kinds.includes(familyOf(i.rubric))), `${i.id} ${v}`);
  }
  for (const kind of ['design', 'product', 'video']) {
    const k = items.filter(i => i.rubric === kind);
    assert.ok(k.some(i => i.label === 'accept') && k.some(i => i.label === 'reject'), kind);
  }
  // Owner decisions are in the set: Snapa and the #338 fan-work takedowns are rejects, owner-added posts are accepts.
  const by = id => items.find(i => i.id === id);
  assert.equal(by('site-csswinner-snapa-sites-uprock-pro').label, 'reject'); assert.equal(by('x-2125370608468775114').label, 'reject');
  assert.equal(by('x-2126107363191234774').label, 'accept');
  // The 2026-12-10 review band (two X accepts, nine X and one site rejects) and the Javelina takedown as a trailer.
  assert.deepEqual(['label', 'labelStatus'].map(k => by('x-2121834058267156701')[k]), ['accept', 'confirmed']);
  assert.deepEqual(by('x-2123595377198915877').expected.vetoes, ['out-of-scope']);
  // Same day: Ceres Heart Ep. 6 taken down as a serial episode (no veto, like the earlier episode rejects), and the two re-screen holds rejected.
  assert.deepEqual(['label', 'labelSource'].map(k => by('x-2121868688244838855')[k]), ['reject', 'owner 2026-12-10 (takedown: serial episode)']);
  assert.equal(by('x-2121868688244838855').expected, undefined);
  // 2026-12-12: Spending as work hours taken down as a blurry phone recording of a screen; no veto covers it, so none is expected.
  assert.deepEqual(['rubric', 'label', 'labelStatus', 'labelSource'].map(k => by('x-2119720404960903540')[k]), ['design', 'reject', 'confirmed', 'owner 2026-12-12 (takedown: phone recording of a screen)']);
  assert.equal(by('x-2119720404960903540').expected, undefined);
  // The audit that followed: three more screen captures taken down with the same label (owner 2026-12-12).
  for (const id of ['x-2112507370496741468', 'x-2055889315801018438', 'x-2112573858754494746']) {
    assert.deepEqual(['rubric', 'label', 'labelStatus', 'labelSource'].map(k => by(id)[k]), ['design', 'reject', 'confirmed', 'owner 2026-12-12 (takedown: phone recording of a screen)']);
    assert.equal(by(id).expected, undefined);
  }
  assert.deepEqual(items.filter(i => i.labelSource === 'owner 2026-12-10 (review band, re-screen after the video English note cap)').map(i => i.candidate.handle), ['k_matsumaru', 'byaiden_vu']);
  // #479 and #487 gallery run review bands (owner 2026-12-13 in #481, 2026-12-14): Candela Office and Frank Bach rejected, no reason given.
  assert.deepEqual(items.filter(i => /^owner 2026-12-1[34] \(review band, #4(79|87) gallery run\)$/.test(i.labelSource)).map(i => [i.candidate.title, i.label, i.labelStatus, !!i.expected]), [['Candela Office', 'reject', 'confirmed', false], ['Frank Bach', 'reject', 'confirmed', false]]);
  // #487 and #492 gallery run review bands (owner 2026-12-15): premotio (re-screened 32/45 in #488) and Ryodgie Barnatia rejected, as recommended, no reason given.
  assert.deepEqual(items.filter(i => /^owner 2026-12-15 \(review band, #4(87|92) gallery run\)$/.test(i.labelSource)).map(i => [i.candidate.title, i.label, i.labelStatus, !!i.expected]), [['premotio', 'reject', 'confirmed', false], ['Ryodgie', 'reject', 'confirmed', false]]);
  // #483 gallery run review band (owner 2026-12-13): Goalkeeper accepted against the recommendation to reject, no reason given.
  assert.deepEqual(items.filter(i => i.labelSource === 'owner 2026-12-13 (review band, #483 gallery run)').map(i => [i.candidate.title, i.label, i.labelStatus, !!i.expected]), [['Goalkeeper', 'accept', 'confirmed', false]]);
  // #467 gallery run review band (owner 2026-12-11): BLOND and Unfiltrd Studio rejected, no reason given.
  assert.deepEqual(items.filter(i => i.labelSource === 'owner 2026-12-11 (review band, #467 gallery run)').map(i => [i.candidate.title, i.label, i.labelStatus]), [['BLOND', 'reject', 'confirmed'], ['Unfiltrd Studio', 'reject', 'confirmed']]);
  // #475 weekly X run review band (owner 2026-12-12): Going, Going, Gone accepted; the Conspiracy Ep. V origin excerpt and Jesus Heals the Leper rejected, no reasons given.
  assert.deepEqual(items.filter(i => i.labelSource === 'owner 2026-12-12 (review band, #475 X run)').map(i => [i.candidate.handle, i.label, i.labelStatus, !!i.expected]), [['fatboypink', 'accept', 'confirmed', false], ['Andrew_McGivern', 'reject', 'confirmed', false], ['byaiden_vu', 'reject', 'confirmed', false]]);
  // #450 gallery run review band (owner 2026-12-10): Niall Hodson and Unhued rejected; Unhued on what was captured (loader and intro only).
  const g450 = items.filter(i => i.labelSource === 'owner 2026-12-10 (review band, #450 gallery run)');
  assert.deepEqual(g450.map(i => [i.candidate.title, i.label, i.labelStatus]), [['Niall Hodson', 'reject', 'confirmed'], ['Unhued', 'reject', 'confirmed']]);
  assert.match(by('site-csswinner-unhued-4wide-jp').basis, /on what was captured/);
  // Design-motion batch 6 (#464, owner 2026-12-11): the nine accept-scored posts held only over the batch target published (Paul Esteves's
  // styleframes as one Illustration picture), the five review-band rows rejected with no reason, and shiritori, a human-made Vimeo piece,
  // published in Design in motion once such videos were allowed there.
  const held6 = items.filter(i => i.labelSource === 'owner 2026-12-11 (held accepts, design-motion batch 6)');
  assert.deepEqual([held6.length, held6.filter(i => i.rubric === 'product').map(i => i.candidate.handle)], [9, ['kimrebeccaa']]);
  assert.ok(held6.every(i => i.label === 'accept' && i.source === 'x' && i.labelStatus === 'confirmed' && !i.expected && !i.calibration));
  const band6 = items.filter(i => i.labelSource === 'owner 2026-12-11 (review band, design-motion batch 6)');
  assert.deepEqual(band6.map(i => i.candidate.handle ?? i.candidate.title), ['juliachaigneau', 'Temaca333', 'bolteau', 'alanomrv', 'The Power of Tape']);
  assert.ok(band6.every(i => i.label === 'reject' && i.labelStatus === 'confirmed' && !i.expected && !i.calibration));
  assert.deepEqual(['rubric', 'source', 'label'].map(k => by('vimeo-1231622682')[k]), ['design', 'vimeo', 'accept']);
  // AI design batch 5 (#460, owner 2026-12-11): two Xiaohongshu holds published (the no-Chinese rule is for the Videos tab; the personal site is a profile reject since 2026-12-30), émffos
  // (only an "AI" tool tag) and CHAMÉ (untraced reference images) rejected, and all sixteen review-band rows rejected, none a veto.
  const held5 = items.filter(i => i.labelSource === 'owner 2026-12-11 (held accepts, AI design batch 5)');
  assert.deepEqual(held5.map(i => [i.id, i.label]), [['xiaohongshu-6af4295a000000002b0268a9', 'accept'], ['behance-259561393', 'reject'], ['behance-258024125', 'reject']]);
  assert.deepEqual(held5.map(i => i.expected?.vetoes), [undefined, ['out-of-scope'], ['not-original']]);
  const band5 = items.filter(i => i.labelSource === 'owner 2026-12-11 (review band, AI design batch 5)');
  assert.deepEqual(['behance', 'xiaohongshu', 'x'].map(s => band5.filter(i => i.source === s).length), [13, 2, 1]);
  assert.ok(band5.every(i => i.label === 'reject' && i.labelStatus === 'confirmed' && !i.expected && !i.calibration));
  assert.deepEqual(band5.filter(i => i.rubric === 'product').map(i => i.candidate.title), ['An app that turns small objects into creatures', 'E-bikes simulator', 'ONLY DND']);
  // #461 X run (owner 2026-12-11): Hanuman taken down as CapCut creator-programme content (like @BGKuaci), the Conspiracy Ep. V teaser rejected as a serial excerpt.
  assert.deepEqual(['label', 'labelSource'].map(k => by('x-2121436410276380752')[k]), ['reject', 'owner 2026-12-11 (takedown: creator programme)']);
  assert.deepEqual(by('x-2121436410276380752').expected.vetoes, ['promo']);
  assert.match(by('x-2127976468512944466').basis, /serial episode excerpt/); assert.equal(by('x-2127976468512944466').expected, undefined);
  // Nova Pharmaceuticals (#413 review band, owner 2026-12-04): well made, but the concept is only hinted and the hero is a familiar agency layout.
  assert.deepEqual(['label', 'labelStatus', 'labelSource'].map(k => by('site-csswinner-novapharm-com-au')[k]), ['reject', 'confirmed', 'owner 2026-12-04 (review band)']);
  // #415 text-card re-screen review band (owner 2026-12-04): LORD and KAAN Architecten accepted, the other four rejected.
  const rescreen = items.filter(i => i.labelSource === 'owner 2026-12-04 (review band, #415 re-screen)');
  assert.deepEqual(rescreen.filter(i => i.label === 'accept').map(i => i.candidate.title), ['LORD', 'KAAN Architecten']);
  assert.equal(rescreen.filter(i => i.label === 'reject' && i.labelStatus === 'confirmed').length, 4);
  // AI video batch 4 review band (#417, owner 2026-12-04): all seven rejected, none a veto or calibration item; only the X post is screenable.
  const batch4 = items.filter(i => i.labelSource === 'owner 2026-12-04 (review band, AI video batch 4)');
  assert.deepEqual(['bilibili', 'vimeo', 'x'].map(s => batch4.filter(i => i.source === s).length), [4, 2, 1]);
  assert.ok(batch4.every(i => i.rubric === 'video' && i.label === 'reject' && i.labelStatus === 'confirmed' && !i.calibration && !i.expected));
  // #419 review band (owner 2026-12-06): RoxaHQ's mermaid serial rejected, no veto, not a calibration item.
  const roxa = items.find(i => i.labelSource === 'owner 2026-12-06 (review band, #419)');
  assert.ok(roxa && roxa.candidate.handle === 'RoxaHQ' && roxa.label === 'reject' && roxa.labelStatus === 'confirmed' && !roxa.calibration && !roxa.expected);
  // AI video batch 5 review band (#422, owner 2026-12-06): the three Higgsfield festival entries accepted (the posts are about the films),
  // HOLD rejected on theme, The Odyssey as shock, the rest on quality.
  const batch5 = items.filter(i => i.labelSource === 'owner 2026-12-06 (review band, AI video batch 5)');
  assert.deepEqual(batch5.filter(i => i.label === 'accept').map(i => i.id), ['x-2094500472539279433', 'x-2126172093297623444', 'vimeo-1230371270']);
  assert.deepEqual(['bilibili', 'vimeo', 'x'].map(s => batch5.filter(i => i.source === s).length), [3, 4, 4]);
  assert.ok(batch5.every(i => i.rubric === 'video' && i.labelStatus === 'confirmed' && !i.calibration));
  assert.deepEqual(batch5.filter(i => i.expected).map(i => [i.id, i.expected.vetoes]), [['x-2094341580190896255', ['shock']]]);
  // #423 gallery review band (owner 2026-12-06): all three sites rejected on quality, no veto.
  const r423 = items.filter(i => i.labelSource === 'owner 2026-12-06 (review band, #423)');
  assert.deepEqual(r423.map(i => i.id), ['onepagelove-afterglow-place', 'minimalgallery-aitormurillo-com', 'minimalgallery-ffforum-site'].map(id => `site-${id}`));
  assert.ok(r423.every(i => i.rubric === 'design' && i.label === 'reject' && i.labelStatus === 'confirmed' && !i.calibration && !i.expected));
  // The 2026-11-29 takedowns (tests, demos, showcases, a tool promo) are confirmed rejects, the Beethoven test among them.
  const owner = items.filter(i => i.labelSource === 'owner 2026-11-29');
  assert.equal(owner.length, 11); assert.ok(owner.every(i => i.rubric === 'video' && i.label === 'reject' && i.labelStatus === 'confirmed'));
  // AI-only scope (owner, 2026-11-30): every human-made video is a reject whose expected veto includes out-of-scope, so a run can
  // tell a scope rejection from a quality one; the AI items keep their own labels.
  const ai = new Set(['Nexoxh', 'niceaunties', 'Gossip_Goblin', 'seiiiiiiiiiiru', 'japan_nobunaga', 'lushustj', 'keshiAIart', 'CaptainHaHaa', 'CharlieDFilm', 'AIwithJessica', 'piichanmanz', 'RoxaHQ', 'JulienPrevostFR', 'muchu2922', 'NemPerez', 'MetacoGen',
    'ChrisGwinnLA', 'Uncanny_Harry', 'k_matsumaru', 'byaiden_vu', 'JoshDaws', 'BGKuaci', 'tunevostudios', 'studio_oneroom', 'PUNPUNinuhime', 'RatteSub', 'minstorylab01', 'Andrew_McGivern', 'fatboypink', 'Kashiko_AIart', 'hero_you__key', '__Ozioma', 'MiraMusic_AI', 'LucBerkefeld', 'iiamjeph', 'bigoma_x', 'The_3spy_Studio']);
  for (const i of items.filter(i => i.rubric === 'video' && i.source === 'x' && !ai.has(i.candidate.handle))) assert.ok(i.label === 'reject' && i.expected.vetoes.includes('out-of-scope'), i.id);
  assert.equal(items.filter(i => i.labelSource === 'owner 2026-11-30 (Videos tab is AI creative only)').length, 15);
  // Fishbowl Spartacus (owner takedown 2026-11-30): suggestive framing without nudity is a confirmed shock reject.
  const fishbowl = by('x-2124541100480180361');
  assert.deepEqual([fishbowl.label, fishbowl.labelStatus, fishbowl.labelSource, fishbowl.expected.vetoes], ['reject', 'confirmed', 'owner 2026-11-30 (takedown: suggestive)', ['shock']]);
  assert.ok(fishbowl.calibration, 'the shock veto quotes it, so its agreement is not independent');
  // The first review-band decisions (owner, 2026-11-30): two accepts, five video rejects on quality, none a veto or calibration item.
  const band = items.filter(i => i.labelSource === 'owner 2026-11-30 (review band)');
  assert.deepEqual([band.length, band.filter(i => i.label === 'accept').length], [7, 2]);
  assert.ok(band.every(i => i.labelStatus === 'confirmed' && !i.calibration && !i.expected), 'quality decisions, not vetoes');
  assert.deepEqual(['x-2125528315041829066', 'x-2121622857008685124'].map(id => by(id).label), ['accept', 'accept']);
  // The 2026-12-02 decisions: two sites accepted, a case grid and six AI videos rejected (two for an unconfirmed maker, four on quality).
  const dec = items.filter(i => i.labelSource === 'owner 2026-12-02 (review band)');
  assert.deepEqual([dec.length, dec.filter(i => i.label === 'accept').map(i => i.id)], [9, ['site-minimalgallery-trulytype-com', 'site-minimalgallery-albumcolors-com']]);
  // Three owner-confirmed accepts became design calibration items on 2026-12-03 (screening-rubric.mjs CALIBRATION.design).
  const calibrated = new Set(['site-minimalgallery-trulytype-com', 'x-1932899293314101747', 'x-2013232145217568987']);
  assert.ok(dec.every(i => i.labelStatus === 'confirmed' && Boolean(i.calibration) === calibrated.has(i.id) && !i.expected));
  assert.ok(dec.filter(i => i.rubric === 'video').every(i => !SCREENABLE.includes(i.source)), 'the video decisions wait for a Vimeo or Bilibili screening path');
  // The #392 review band (owner, 2026-12-02): all three sites rejected; Broadside sells NFT avatars, so its expected veto is promo.
  const r392 = items.filter(i => i.labelSource === 'owner 2026-12-02 (review band, #392)');
  assert.deepEqual(r392.map(i => [i.id, i.label, i.labelStatus]), ['csswinner-broadside2037-com', 'minimalgallery-itsasidejob-com', 'csswinner-oshri3d-dev'].map(id => [`site-${id}`, 'reject', 'confirmed']));
  assert.deepEqual(by('site-csswinner-broadside2037-com').expected.vetoes, ['promo']);
  assert.ok(by('x-2121906990889017411').calibration, 'the crosswalk is the prompt\'s out-of-scope example');
  // The AI design batch review band (#394, owner 2026-12-02): two image posts accepted, ten rejected; v0 shown by a Vercel designer
  // and a camp sign-up page are promo, a poster archive of other brands' work and an idea credited to someone else are not-original.
  const aiBand = items.filter(i => i.labelSource === 'owner 2026-12-02 (review band, AI design batch)');
  assert.deepEqual([aiBand.length, aiBand.filter(i => i.label === 'accept').map(i => i.candidate.handle)], [12, ['jameygannon', 'Dari_Designs']]);
  assert.ok(aiBand.every(i => i.rubric === 'design' && i.source === 'x' && i.labelStatus === 'confirmed' && Boolean(i.calibration) === calibrated.has(i.id)));
  assert.deepEqual(by('x-2056625294078079350').expected.vetoes, ['promo']);
  // AI design batch 2 review band (#397, owner 2026-12-03): all fourteen rejected; animating someone else's images is not-original,
  // a seller of 3D asset packs showing an editor is promo, the rest are quality or scope rejects without a veto.
  const ai2 = items.filter(i => i.labelSource === 'owner 2026-12-03 (review band, AI design batch 2)');
  assert.deepEqual([ai2.length, ai2.filter(i => i.label === 'accept').length], [14, 0]);
  assert.ok(ai2.every(i => i.rubric === 'design' && i.source === 'x' && i.labelStatus === 'confirmed' && !i.calibration));
  assert.deepEqual(ai2.filter(i => i.expected).map(i => [i.candidate.handle, i.expected.vetoes]), [['vikktorrrre', ['not-original']], ['hamster_wat', ['promo']]]);
  // The #399 gallery run's review band (owner 2026-12-03): both sites rejected on quality, no veto.
  const r399 = items.filter(i => i.labelSource === 'owner 2026-12-03 (review band, gallery run #399)');
  assert.deepEqual(r399.map(i => [i.id, i.label, i.labelStatus, !!i.expected]), ['minimalgallery-mariona-agency', 'csswinner-ttm-supply'].map(id => [`site-${id}`, 'reject', 'confirmed', false]));
  // Takedowns after the library re-score (owner 2026-12-03): four reposts by curation accounts are not-original, the
  // sexualised illustration is shock. The uncredited photo roundup (uisabor) is left out: the benchmark screens video posts only.
  const t1203 = items.filter(i => i.labelSource === 'owner 2026-12-03 (takedown, library re-score)');
  assert.deepEqual(t1203.map(i => [i.candidate.handle, i.label, i.expected.vetoes[0]]), [['motionographer', 'reject', 'not-original'], ['rebrandgallery', 'reject', 'not-original'], ['spottedinprod', 'reject', 'not-original'], ['visualatelier8', 'reject', 'not-original'], ['TayeRexx', 'reject', 'shock']]);
  // Shane Levine's Lucky Air Balloon (owner 2026-12-04): he founded @turbodesignco, so it is his studio's own work; re-added, an accept.
  const shane = by('x-2116219986020880404');
  assert.deepEqual([shane.label, shane.labelStatus, shane.labelSource, shane.expected], ['accept', 'confirmed', "owner 2026-12-04 (re-add, studio founder's own work)", undefined]);
  // AI design batch 3 review band (#404, owner 2026-12-04): six rejected on quality, no veto. Guronnimo's grass site, accepted that day, is a profile reject since 2026-12-30.
  const ai3 = items.filter(i => i.labelSource === 'owner 2026-12-04 (review band, AI design batch 3)');
  assert.deepEqual([ai3.length, ai3.filter(i => i.label === 'accept').map(i => i.candidate.handle)], [6, []]);
  assert.ok(ai3.every(i => i.rubric === 'design' && i.source === 'x' && i.labelStatus === 'confirmed' && !i.calibration && !i.expected));
  // AIwithJessica's #406 short (owner takedown 2026-12-04): a platform collaboration credit reads as sponsored, a promo reject.
  const fish = by('x-2127950838555721834');
  assert.deepEqual([fish.rubric, fish.label, fish.labelStatus, fish.expected.vetoes], ['video', 'reject', 'confirmed', ['promo']]);
  // The UI details review band (#402, owner 2026-12-03): three accepted, ten rejected on quality, no veto.
  const uiBand = items.filter(i => i.labelSource === 'owner 2026-12-03 (review band, UI details batch)');
  assert.deepEqual([uiBand.length, uiBand.filter(i => i.label === 'accept').map(i => i.candidate.handle)], [13, ['mike_matas', 'jeetnirnejak', 'samselikoff']]);
  // Since 2026-12-04 they are scored on the product rubric; four of them are its calibration examples.
  assert.ok(uiBand.every(i => i.rubric === 'product' && i.source === 'x' && i.labelStatus === 'confirmed' && !i.expected));
  assert.deepEqual(uiBand.filter(i => i.calibration).map(i => i.candidate.handle), ['jeetnirnejak', 'samselikoff', 'ikramhsakib', 'ujjwalagg2603']);
  // Product UI the owner kept (2026-12-04): the 13 product and pricing pages of #389, Linear · Projects and Notion · First page,
  // all accepts on the product rubric; the fifteen published UI details of #402 are draft accepts.
  const kept = items.filter(i => i.labelSource === 'owner 2026-12-04 (keep product UI)');
  assert.equal(kept.length, 15);
  assert.ok(kept.every(i => i.rubric === 'product' && i.source === 'site' && i.label === 'accept' && i.labelStatus === 'confirmed' && i.candidate.link));
  assert.deepEqual(kept.filter(i => i.calibration).map(i => i.id).sort(), ['site-library-linear-pricing', 'site-library-new-project', 'site-library-raycast-pricing', 'site-library-screen-studio']);
  const published = items.filter(i => /^published in the UI details batch \(#402/.test(i.basis));
  assert.ok(published.length === 15 && published.every(i => i.rubric === 'product' && i.label === 'accept' && i.labelStatus === 'draft'));
  // The review bands of AI design batch 4 (#424) and the AI still-life batch (#427), owner 2026-12-07: all sixteen accepted
  // (14 Behance projects, which no benchmark run can screen yet, and two X posts); Chatty and Snatch are product UI.
  const b1207 = items.filter(i => i.labelSource === 'owner 2026-12-07 (review band, AI design batch 4 and AI still-life)');
  assert.deepEqual(['behance', 'x'].map(s => b1207.filter(i => i.source === s).length), [14, 2]);
  assert.ok(b1207.every(i => i.label === 'accept' && i.labelStatus === 'confirmed' && !i.calibration && !i.expected));
  assert.deepEqual(b1207.filter(i => i.rubric === 'product').map(i => i.id), ['behance-258262949', 'x-2117278213068181634']);
  assert.equal(CALIBRATION.product.length, items.filter(i => i.rubric === 'product' && i.calibration).length, 'every product calibration example is a benchmark item');
});

const item = (id, rubric, label, extra = {}) => ({ id, rubric, label, source: 'x', ...extra });
const s = (band, total, scores = {}, vetoes = []) => ({ band, total, max: 40, vetoes, scores: Object.fromEntries(Object.entries(scores).map(([k, n]) => [k, { score: n, reason: 'r' }])) });

test('agreement counts bands, collect-or-not, vetoes and per-dimension separation', () => {
  const results = [
    { item: item('a', 'video', 'accept', { calibration: true, expected: { total: 34 } }), screening: s('accept', 32, { idea: 5 }) },
    { item: item('b', 'video', 'accept'), screening: s('review', 27, { idea: 3 }) },
    { item: item('c', 'video', 'reject', { expected: { vetoes: ['fan-work'] } }), screening: s('reject', null, {}, ['fan-work']) },
    { item: item('d', 'video', 'reject'), screening: s('reject', 20, { idea: 2 }) },
    { item: item('e', 'video', 'review'), error: 'timeout' },
  ];
  const a = agreement(results), v = a.rubrics.video;
  assert.deepEqual([a.screened, a.errors, v.n, v.same, v.independent, v.sameIndependent, v.collect, v.vetoItems, v.vetoHits, v.totalGap], [4, 1, 4, 3, 3, 2, 3, 1, 1, 2]);
  assert.equal(v.confusion.accept.review, 1);
  assert.deepEqual(v.dims.find(d => d.key === 'idea'), { key: 'idea', accept: 4, review: null, reject: 2, gap: 2 });
  // Precision: how often the owner agrees with the model's decision; recall: how much of the owner's the model finds.
  assert.deepEqual(v.decisions, { accept: { said: 1, owner: 2, both: 1 }, reject: { said: 2, owner: 2, both: 2 } });
  assert.deepEqual([v.distribution[32], v.distribution[20]], [{ accept: 1, review: 0, reject: 0 }, { accept: 0, review: 0, reject: 1 }]);
  const text = format(results, a);
  assert.match(text, /accept: precision 1\/1 \(100%\), recall 1\/2 \(50%\)/); assert.match(text, /20: 0\+1, 27: 1\+0, 32: 1\+0/);
  assert.match(text, /≠ b \[video\] label accept → review 27\/40/); assert.match(text, /\? e .*timeout/);
  assert.match(text, /video: band agreement 3\/4 \(75%\); without calibration items 2\/3 \(67%\); collect-or-not 3\/4 \(75%\)/);
});

const ok = '{"vetoes": [], "scores": {"concept": {"score": 4, "reason": "r"}, "craft": {"score": 4, "reason": "r"}, "originality": {"score": 4, "reason": "r"}, "extensibility": {"score": 4, "reason": "r"}, "consistency": {"score": 3, "reason": "r"}, "learnability": {"score": 3, "reason": "r"}}, "name": "Icons"}';

test('an item is screened like its source, and a site-builder subdomain never reaches the model', async () => {
  const asked = [];
  const dep = {
    ask: p => { asked.push(p); return ok; },
    syndication: () => ({ mediaDetails: [{ type: 'video', video_info: { variants: [{ content_type: 'video/mp4', url: 'https://video.twimg.com/a/720x720/v.mp4' }] } }] }),
    oembed: () => ({ author_name: 'D', html: '<blockquote><p lang="en">icons</p>&mdash; D (@d) <a href="https://twitter.com/d/status/1">November 1, 2026</a></blockquote>' }),
    sheet: () => '/s.jpg', page: () => { throw new Error('no page expected'); }, screenshot: () => '/s.png',
  };
  const design = await screenItem({ id: 'x-1', rubric: 'design', source: 'x', candidate: { id: '2100000000000000001', url: 'https://x.com/d/status/2100000000000000001', handle: 'd' } }, dep, '/tmp');
  assert.deepEqual([design.band, design.total, design.notes.name], ['accept', 34, 'Icons']);
  assert.match(asked[0], /design inspiration library/); assert.match(asked[0], /extensibility instead of hierarchy/);
  const snapa = await screenItem({ id: 's', rubric: 'design', source: 'site', candidate: { link: 'https://snapa.sites.uprock.pro/' } }, dep, '/tmp');
  assert.deepEqual(snapa.vetoes, ['template']); assert.equal(asked.length, 1);
  assert.match(designPostPrompt({ id: '1', handle: 'd' }, { author: 'D', handle: 'd', date: 'x', text: '"quoted"' }, '/s.jpg'), /Post text: "\\"quoted\\""/);
});

test('a run keeps an unreadable item as an error and screens the rest, writing nothing', async () => {
  const dir = await fs.mkdtemp(path.join((await import('node:os')).tmpdir(), 'bm-test-')), set = path.join(dir, 'set.json');
  await fs.writeFile(set, JSON.stringify({ items: [
    { id: 'x-1', rubric: 'design', source: 'x', label: 'accept', candidate: { id: '2100000000000000001', url: 'https://x.com/d/status/2100000000000000001', handle: 'd' } },
    { id: 'x-2', rubric: 'design', source: 'x', label: 'reject', candidate: { id: '2100000000000000002', url: 'https://x.com/d/status/2100000000000000002', handle: 'd' } },
  ] }));
  const io = {
    ask: () => ok, sheet: () => '/s.jpg',
    syndication: id => (id === '2100000000000000002' ? { mediaDetails: [] } : { mediaDetails: [{ type: 'video', video_info: { variants: [{ content_type: 'video/mp4', url: 'https://video.twimg.com/a/720x720/v.mp4' }] } }] }),
    oembed: () => ({ author_name: 'D', html: '<blockquote><p lang="en">x</p>&mdash; D (@d) <a href="https://twitter.com/d/status/1">November 1, 2026</a></blockquote>' }),
  };
  const before = await fs.readFile(set, 'utf8');
  const results = await run({ set, io, jobs: 2 });
  assert.equal(results[0].screening.band, 'accept'); assert.match(results[1].error, /no video/);
  assert.equal(await fs.readFile(set, 'utf8'), before);
});

test('a run skips items from sources it cannot screen yet', async () => {
  const dir = await fs.mkdtemp(path.join((await import('node:os')).tmpdir(), 'bm-test-')), set = path.join(dir, 'set.json');
  await fs.writeFile(set, JSON.stringify({ items: [{ id: 'vimeo-1', rubric: 'video', source: 'vimeo', label: 'reject', candidate: { url: 'https://vimeo.com/1' } }] }));
  assert.deepEqual(await run({ set, io: { ask: () => { throw new Error('should not screen'); } } }), []);
});

test('an item that never answers times out as an error, and every finished item is saved as it lands', async () => {
  const dir = await fs.mkdtemp(path.join((await import('node:os')).tmpdir(), 'bm-test-')), set = path.join(dir, 'set.json');
  await fs.writeFile(set, JSON.stringify({ items: [{ id: 's-1', rubric: 'design', source: 'site', label: 'accept', candidate: { link: 'https://hang.example/' } }] }));
  const saved = [];
  const results = await run({ set, timeout: 50, io: { page: () => new Promise(() => {}) }, save: done => { saved.push(done.length); } });
  assert.match(results[0].error, /no answer within/); assert.deepEqual(saved, [1]);
});

test('a product item is screened on the product rubric, for X posts and sites alike', async () => {
  const asked = [], product = JSON.stringify({ vetoes: [], name: 'Linear Pricing', tag: 'SaaS', official: false, focus: { zh: '方案列', en: 'Plan columns' }, application: { zh: '定价页', en: 'Pricing pages' },
    scores: Object.fromEntries(Object.entries({ clarity: 5, craft: 5, interaction: 4, consistency: 4, learnability: 3, originality: 2 }).map(([k, n]) => [k, { score: n, reason: 'r' }])) });
  const dep = {
    ask: p => { asked.push(p); return product; },
    syndication: () => ({ mediaDetails: [{ type: 'video', video_info: { variants: [{ content_type: 'video/mp4', url: 'https://video.twimg.com/a/720x720/v.mp4' }] } }] }),
    oembed: () => ({ author_name: 'D', html: '<blockquote><p lang="en">a picker</p>&mdash; D (@d) <a href="https://twitter.com/d/status/1">November 1, 2026</a></blockquote>' }),
    sheet: () => '/s.jpg', page: () => ({ html: '<title>Pricing</title><meta property="og:title" content="Pricing">', url: 'https://linear.app/pricing', status: 200 }), screenshot: () => '/s.png',
  };
  const post = await screenItem({ id: 'x-1', rubric: 'product', source: 'x', candidate: { id: '2100000000000000001', url: 'https://x.com/d/status/2100000000000000001', handle: 'd' } }, dep, '/tmp');
  const site = await screenItem({ id: 's', rubric: 'product', source: 'site', candidate: { link: 'https://linear.app/pricing', title: 'Linear Pricing', source: 'library', sourceName: 'hand curation' } }, dep, '/tmp');
  for (const r of [post, site]) assert.deepEqual([r.band, r.total, r.max], ['accept', 37, 45]);
  for (const p of asked) { assert.match(p, /This is product UI/); assert.match(p, /- interaction \(interaction and usability/); assert.doesNotMatch(p, /extensibility instead of hierarchy/); }
  assert.match(asked[1], /scores low on clarity and consistency/);
});

// A site capture stuck on a loader (site-capture.mjs) is not scored: the item counts as an error, and the model is not asked.
test('a site capture stuck on a loader is an error, not a score', async () => {
  const asked = [];
  const dep = { page: async url => ({ status: 200, url, html: '<title>Loader</title>' }), screenshot: async () => ({ file: '/s.png', moved: [null, false, false], loader: 'stuck' }), ask: async () => { asked.push(1); return '{}'; } };
  await assert.rejects(screenItem({ id: 's', rubric: 'design', source: 'site', candidate: { link: 'https://loader.example/', title: 'Loader' } }, dep, '/tmp'), /only a loader/);
  // A screen still showing only the page background after its retry (premotio, #487) is an error the same way.
  const blank = { ...dep, screenshot: async () => ({ file: '/s.png', moved: [null, true, true], loader: null, blank: [2, 3] }) };
  await assert.rejects(screenItem({ id: 's', rubric: 'design', source: 'site', candidate: { link: 'https://loader.example/', title: 'Loader' } }, blank, '/tmp'), /only the page background on screen 2 and 3/);
  assert.equal(asked.length, 0);
  // The control: a capture whose loader cleared is screened as usual.
  const cleared = { ...dep, screenshot: async () => ({ file: '/s.png', moved: [null, true, true], loader: 'cleared' }), ask: async () => { asked.push(1); return JSON.stringify({ vetoes: [], scores: Object.fromEntries(['concept', 'craft', 'originality', 'hierarchy', 'consistency', 'learnability'].map(k => [k, { score: 4, reason: `${k} line` }])), accept: true, name: 'Loader', tag: 'Studio', official: false, focus: { zh: '想法：一页讲完', en: 'Idea: one page' }, application: { zh: '工作室首页', en: 'Studio homepages' } }); } };
  const done = await screenItem({ id: 's', rubric: 'design', source: 'site', candidate: { link: 'https://loader.example/', title: 'Loader' } }, cleared, '/tmp');
  assert.equal(asked.length, 1);
  assert.ok(Number.isFinite(done.total));
});

test('rescoring stored results applies today\'s thresholds and labels to the stored scores, without a model', () => {
  const four = { concept: 4, craft: 4, originality: 4, hierarchy: 4, consistency: 4, learnability: 4 }, three = Object.fromEntries(Object.keys(four).map(k => [k, 3]));
  const stored = [
    { item: item('a', 'design', 'accept'), screening: { ...s('review', 1, four), max: 45 } },
    { item: item('b', 'design', 'accept'), screening: { ...s('accept', 1, three), max: 45 } },
    { item: item('c', 'design', 'reject'), screening: s('reject', null, {}, ['promo']) },
    { item: item('d', 'design', 'reject'), error: 'gone' },
    { item: item('dropped', 'design', 'reject'), screening: s('reject', null, {}, ['promo']) },
  ];
  const out = rescore(stored, [item('a', 'design', 'accept'), item('b', 'design', 'reject'), item('c', 'design', 'reject'), item('d', 'design', 'reject')]);
  assert.deepEqual(out.map(r => [r.item.id, r.item.label, r.screening?.band, r.screening?.total]), [['a', 'accept', 'accept', 36], ['b', 'reject', 'reject', 27], ['c', 'reject', 'reject', null], ['d', 'reject', undefined, undefined]]);
  assert.ok(RUBRICS.design.review > 27 && RUBRICS.design.accept <= 36);
});

test('a photo post is screened from its pictures, the named one or the first four, read through either media source', async () => {
  const photo = n => ({ type: 'photo', url: `https://pbs.twimg.com/media/${n}.jpg`, width: 10, height: 10 });
  const json = fromFxtwitter({ tweet: { media: { all: [1, 2, 3, 4, 5].map(photo) } } });
  assert.equal(pickMedia(json), null); assert.equal(pickPhoto(json, 5).poster, 'https://pbs.twimg.com/media/5.jpg');
  const film = fromFxtwitter({ tweet: { media: { all: [{ type: 'gif', url: 'x', thumbnail_url: 'https://pbs.twimg.com/t.jpg', width: 720, height: 720, variants: [{ content_type: 'video/mp4', url: 'https://video.twimg.com/a/720x720/v.mp4' }] }] } } });
  assert.equal(pickMedia(film).video, 'https://video.twimg.com/a/720x720/v.mp4');
  const asked = [], sheets = [];
  const dep = {
    ask: p => { asked.push(p); return ok; }, syndication: () => json, pictures: urls => { sheets.push(urls.length); return '/s.jpg'; }, sheet: () => { throw new Error('no video'); },
    oembed: () => ({ author_name: 'D', html: '<blockquote><p lang="en">icons</p>&mdash; D (@d) <a href="https://twitter.com/d/status/1">November 1, 2026</a></blockquote>' }),
  };
  const post = { id: '2100000000000000001', url: 'https://x.com/d/status/2100000000000000001', handle: 'd' };
  await screenItem({ id: 'x-1', rubric: 'design', source: 'x', candidate: post }, dep, '/tmp');
  await screenItem({ id: 'x-1', rubric: 'design', source: 'x', candidate: { ...post, photo: 4 } }, dep, '/tmp');
  assert.deepEqual(sheets, [4, 1]);
  assert.match(asked[0], /4 pictures, left to right/); assert.match(asked[1], /one picture from the post/); assert.doesNotMatch(asked[1], /six frames/);
});

test('a confirmed-only run skips drafts, and a resumed one keeps finished items and screens the rest', async () => {
  const dir = await fs.mkdtemp(path.join((await import('node:os')).tmpdir(), 'bm-test-')), set = path.join(dir, 'set.json');
  const site = (id, labelStatus) => ({ id, rubric: 'design', source: 'site', label: 'reject', labelStatus, candidate: { link: `https://${id}.sites.uprock.pro/` } });
  await fs.writeFile(set, JSON.stringify({ items: [site('a', 'confirmed'), site('b', 'draft'), site('c', 'confirmed'), site('d', 'confirmed')] }));
  const kept = { band: 'reject', total: 20, max: 45, vetoes: [], scores: {} };
  const results = await run({ set, confirmed: true, done: [{ item: { id: 'a' }, screening: kept }, { item: { id: 'c' }, error: 'timeout' }] });
  assert.deepEqual(results.map(r => r.item.id), ['a', 'c', 'd']);
  assert.equal(results[0].screening, kept); assert.deepEqual(results[1].screening.vetoes, ['template']);
});
