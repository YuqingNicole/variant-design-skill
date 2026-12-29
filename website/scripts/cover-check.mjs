// Whether the share image a site declares can be its card's cover. The weekly runs used to store the address unopened, so on 2026-12-29
// (#561) one card went live with an image that answers 404 (Il Capo Production) and another with a portrait of the musician instead of
// his site (Sylvain Monchocé). The owner's rule: a cover shows the work, not a portrait or a logo. Now the image of a site that will be
// published or held is downloaded and read next to our capture; when it fails, threads-publish.mjs uses the capture's first screen.
import fs from 'node:fs/promises';
import path from 'node:path';
import { download, encode } from './covers.mjs';
import { VIEWPORT } from './site-capture.mjs';

const fileOf = shot => (typeof shot === 'string' ? shot : shot.file);
// The capture stacks the screens (site-capture.mjs); the first is the top of the image.
export async function firstScreen(shot) {
  const { default: sharp } = await import('sharp');
  return sharp(fileOf(shot)).extract({ left: 0, top: 0, ...VIEWPORT }).png().toBuffer();
}

export const coverPrompt = (share, screens) => `A design library shows each website with one cover picture, and the cover must show the site's design.
Read two images. ${share} is the picture the site publishes for shared links, the candidate cover. ${screens} is our capture of the site's first screens, for comparison.
Answer "fits": false only when the candidate shows nothing of the design: just a logo or wordmark on a plain ground, just a portrait or snapshot of a person, or a stock-like photo with none of the site's layout, type or artwork. A screenshot, a device mockup, a composed key visual or a poster-like card in the site's own style fits, even when it differs from the capture. When in doubt, it fits.
Reply with JSON only: {"fits": true or false, "shows": "<what the candidate shows, at most 12 words>"}`;

// The reason the share image cannot be the cover, or null when it can. A check that itself fails (no sharp, no model, an unreadable
// answer) finds no fault: the card then keeps the site's image, as before.
export async function coverFault(url, shot, dir, ask, { get = download } = {}) {
  let sharp; try { ({ default: sharp } = await import('sharp')); } catch { return null; }
  let bytes;
  try { bytes = await get(url); await encode(bytes, '/covers/check'); } catch (error) { return `does not open, ${error.message}`; }
  try {
    const share = path.join(dir, 'share.png');
    await fs.writeFile(share, await sharp(bytes).rotate().resize({ width: VIEWPORT.width, withoutEnlargement: true }).png().toBuffer());
    const answer = JSON.parse(/\{[\s\S]*\}/.exec(String(await ask(coverPrompt(share, fileOf(shot)), dir)))[0]);
    return answer.fits === false ? `shows nothing of the page, ${String(answer.shows ?? '').replace(/\s+/g, ' ').trim().slice(0, 100) || 'no description'}` : null;
  } catch { return null; }
}
