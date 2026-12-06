# Where AI creative videos can come from, 2026-11-30

On 2026-11-30 the owner asked for a wider search for material: "素材可以多找一下，不限于 Threads、小红书、X 和抖音" (look further, beyond Threads, Xiaohongshu, X and Douyin). Until now the Videos tab took X posts (`x-media.mjs`), YouTube videos and Threads posts. This note covers three things for each platform: what it allows, what the site now supports, and how a first batch was picked. The rules carried over from earlier decisions:

- Automated discovery uses only official APIs or RSS. The owner turned down automated YouTube scraping on ToS grounds, and that decision covers every platform here.
- Manual curation in an ordinary logged-in browser is fine.
- Nothing is downloaded or rehosted. A card may show only a poster address the platform itself publishes, and the detail loads the platform's own player when the visitor asks for it.

"Checked" below means checked today from this machine: an HTTP request, or a page opened in Ego Lite. Everything else comes from the platform's public developer documentation or terms as we understand them. It was not re-verified today and should be read again before anything is built on it.

## Phase A: what each platform allows

| Platform | (1) Finding posts | (2) Showing them | (3) Automated scraping | Notes |
| --- | --- | --- | --- | --- |
| **Threads** | Official Threads API keyword search (`threads_keyword_search`, needs Meta app review). Already wired up as weekly discovery (#279) and still waiting on the maintainer's Meta app. Manual search in a logged-in browser works. | Official embed (the post's "Get embed code" iframe). Already in use (`ThreadsPost.tsx`), loaded on click. | Meta's terms forbid automated collection without permission. Use the API only. | No change in this PR. |
| **Xiaohongshu (小红书 / RED)** | No public content or search API: the open platform serves merchants and ads. Checked: web search shows only a login wall ("登录后查看搜索结果"). Notes can be found by hand while logged in. | **No official embed.** A note's share link carries an `xsec_token` from the logged-in account that copied it, and the token expires, so records store the plain `https://www.xiaohongshu.com/explore/<note id>` address without any query (owner, 2026-12-06; enforced in `inspiration-data.test.mjs`). Logged-out visitors, and many visitors without the token, see a login wall or a "note unavailable" page. Downloaded images and videos carry an in-picture watermark with the account ID. Poster images come from signed CDN addresses that we do not treat as stable. | The user agreement forbids crawlers and automated access. Manual only. | The site supports a link-out card (text card, plus the poster if a stable one exists). It never shows an iframe. |
| **Douyin (抖音)** | Douyin Open Platform APIs need a registered app and the user's own authorization. There is no general public search. Checked: web search shows a QR or SMS login wall ("登录后即可搜索更多精彩视频"). | Official player address `https://open.douyin.com/player/video?vid=<id>` (checked: HTTP 200). Posters are signed CDN addresses with an `x-expires` parameter, so they are not stored. | The terms of service forbid crawlers. Manual only. | Mainland platform. douyin.com loads from abroad, but search and most browsing need a mainland phone or app login. |
| **TikTok** | Display API (only the logged-in user's own videos) and Research API (only approved academic researchers in some regions). Neither is open for discovery. Checked: logged-out search returned "Something went wrong". | Public oEmbed with no key. Checked: `tiktok.com/oembed` returns an iframe for `https://www.tiktok.com/player/v1/<id>`. Thumbnails are signed and expire, so none is stored. | The terms forbid scraping. Manual only. | No pick this round. Search failed logged out, and this browser has no TikTok login. |
| **Instagram Reels** | Graph API hashtag search only for a business account the app manages, after app review. Checked: logged-out browsing redirects to the login page. | Official embed `https://www.instagram.com/reel/<code>/embed/`. oEmbed needs a Meta app token. Media addresses expire. | Meta's terms forbid automated collection. | No pick this round: this browser has no Instagram session. |
| **YouTube / Shorts** | Official Data API v3 search (daily quota) and per-channel RSS (`/feeds/videos.xml?channel_id=`). Both are already used (`youtube-discovery.mjs`). | Official embed through youtube-nocookie.com, loaded on click (`YouTubePlayer.tsx`). Thumbnails come from `i.ytimg.com`. | The terms forbid scraping. The owner refused it, so API and RSS only. | No change. |
| **Vimeo (incl. Staff Picks)** | Official API (developer app token). RSS feeds for channels and users, with Staff Picks at `vimeo.com/channels/staffpicks/videos/rss` (checked: valid RSS). Logged-out web search works for manual picks (checked). | **Public oEmbed with no key** (checked: `vimeo.com/api/oembed.json` returns title, author, length and an `i.vimeocdn.com` thumbnail). Official player at `player.vimeo.com/video/<id>`, with `dnt=1` to turn off tracking. | The terms forbid scraping outside the API. | The cleanest platform for both curation and embedding. |
| **Bilibili (哔哩哔哩)** | No official open search API for third parties: the open platform covers creators, live streaming and games. Logged-out web search works for manual picks (checked). Bilibili has no official RSS. Third-party RSS bridges scrape the site, so they are not used. | Official player at `player.bilibili.com/player.html?bvid=<BV id>`. Checked: each page declares it in `og:video`. Covers are on `i0/i1/i2.hdslb.com`. Checked: the host returns 403 to a foreign `Referer` and 200 without one, so the card loads it with `referrerPolicy="no-referrer"`. | The user agreement forbids crawlers. Manual only. | Logged out, playback is lower resolution, and the page offers HD after login. Some videos are region-locked. The site serves AI translation for some videos, and its auto-translated page title can differ from the original title. |
| **Behance / Dribbble (motion)** | Behance's API stopped issuing new keys years ago. Dribbble's API v2 returns only the authenticated user's own shots, with no search. | Behance has an official project embed. Dribbble has none, so it gets a poster and a link. | Both terms forbid scraping. | Mostly human-made design motion, which belongs in Design in motion rather than the AI-only Videos tab. Not supported as a Videos platform. |
| **AI film showcases (Runway AIFF, Curious Refuge, festival lists)** | Public winner and selection pages, read by hand. | The films are hosted on Vimeo, YouTube or the festival's own site, so we link and embed the host's copy. A festival page is a `via` credit, never the source. | Same as the host platform. | A good way to find work that has already been judged. The screening rule still applies: a tool company's showcase reel is `promo`, and a film entered in its festival is not. |

## Phase B: what the site supports now

- A new reference kind, `platform-video`, with a `video` record of `{ platform, id, channel, channelUrl, date?, seconds?, poster? }`. The platforms are `vimeo`, `bilibili`, `douyin`, `tiktok`, `instagram` and `xiaohongshu` (`website/src/platform-video.ts`).
- Each platform declares the page address pattern a record must use, and that pattern must contain the stored id. It also declares its official player address, or `null` for Xiaohongshu. The data test rejects an entry whose address and id disagree, so the player can only load the video the record names.
- Card (`PlatformThumb.tsx`): the stored poster, loaded directly from the platform's host with `no-referrer`. Vercel's image service is not used because `vercel.json` already lists 50 image hosts, Vercel's cap (`link-preview.mjs` `imageHostCap`). Bilibili posters are stored at the size Bilibili's own image service serves (`@640w_360h_1c.webp`); Vimeo posters come from oEmbed at 640 px. If the poster fails, the card shows the text card. A platform with no stable poster shows the text card, so nothing pretends to be a frame of the video. The card credit reads "author · platform".
- Detail (`PlatformPlayer.tsx`, loaded with the other detail media and not part of the home script): the poster with a play button. Pressing it loads the official player. The caption names the creator (linked to their profile) and the length, warns that the platform may record the visit, and links to "Watch on {platform}". Xiaohongshu instead says the platform offers no official embed and links out. Vertical platforms keep a phone-shaped frame. The source line reads "{platform} video" in both languages.

## Phase D: daily discovery sketch

Update 2026-12-01: item 1 (Vimeo RSS) is built, see `docs/vimeo-discovery.md`. Item 2 (API search) is not.

Only two of the new platforms offer an official feed that permits automated reading:

1. **Vimeo RSS**:
   - Poll the Staff Picks feed and a short owner-approved list of creator RSS feeds daily.
   - Each item gives the id, title, author, date and description. The public oEmbed then adds length and thumbnail.
   - Candidates go to a `vimeo-video-inbox.json`, like `youtube-video-inbox.json`.
   - Screening follows `youtube-publish.mjs`: the oEmbed thumbnail plus the description is all the model sees. It cannot watch the video, so anything in the accept band without AI evidence in the text (the description has to say it was made with generative AI) is held for review.
   - Staff Picks are mostly human-made. Expect the AI-only rule to reject most of them, which is why the creator list matters more.
2. **Vimeo API search** (`GET /videos?query=`) with an app token, as an optional second source. It counts against the API rate limit, and keywords would mirror `youtube-discovery.json`.

Threads and YouTube already have official discovery. TikTok and Instagram APIs do not allow general discovery for an app like this. Douyin, Xiaohongshu and Bilibili offer no official public search or feed, so they stay manual: an editor curates by hand in a logged-in browser, as in Phase C. Scraping their web endpoints or using third-party RSS bridges would break their terms and the owner's rule.

## Phase C: first batch

Picked by hand on 2026-11-30 in Ego Lite. No likes, follows, comments or messages were sent. Bilibili and Vimeo were browsed logged out. Douyin video and hashtag pages also open logged out, though Douyin search does not. Each candidate was played in the platform's own page or official player, and 8 to 12 frames spread across the whole length were inspected. That is a sample, so the notes describe only what those frames, the on-screen subtitles and the author's description show. They make no claim about audio or about frames that were not inspected. Scores are curatorial judgments computed with `screening-rubric.mjs` (`video` rubric, accept ≥ 30/40), not measurements. All six are `ai: true`, one per author. Their English notes are marked draft until reviewed.

| Work | Platform | Author | AI evidence | idea / completeness / craft / originality / shareability | Total |
| --- | --- | --- | --- | --- | --- |
| [《永生世界》Forever World](https://www.bilibili.com/video/BV19iLv6bEKh/) | Bilibili | 胡搞瞎搞MessAround | Description: "本作品所有视频与音频内容均由AI生成"; tags AI动画, AIGC | 4 / 4 / 4 / 4 / 3 | 31 |
| [《几十亿分之一》One in Billions](https://www.bilibili.com/video/BV1KTwCzsEqR/) | Bilibili | 拓星研究所 | Entered in Bilibili's AI creation contest (tag B站AI创作大赛); self-made copyright flag | 4 / 4 / 5 / 4 / 4 | 34 |
| [《小孟来了》Little Meng](https://www.bilibili.com/video/BV1grgf61Ejx/) | Bilibili | 艺类分子 | Title "AI短片"; tags #AI短片, #AI | 4 / 4 / 4 / 4 / 3 | 31 |
| [《神奇异宠店》Odd Pet Shop](https://www.bilibili.com/video/BV1kBNm6nEVG/) | Bilibili | 怪老板日记 | Tags AI视频 and AI启蒙动画创作大赛 (an AI animation contest) | 4 / 3 / 4 / 4 / 4 | 30 |
| [《南宋第一猫奴》Lu You and his cat](https://www.douyin.com/video/7636435487360634483) | Douyin | 寥若ˇ晨星 | Entered in the 西湖新风 AI comic-drama contest (#西湖新风AI漫剧创作大赛, #与光AI) | 4 / 4 / 4 / 4 / 3 | 31 |
| [Mateo & Pip](https://vimeo.com/1249430057) | Vimeo | Daniel Atzil (ArcaneWiz) | Description: "an 83-second wordless AI animated short film"; "AI" mark in the frame corner | 4 / 4 / 4 / 3 / 4 | 31 |

Notes on judgment:

- **Forever World**: the description declares an original story ("原创故事禁止转载"). The comic-style cast keeps the same faces across a stacked city, the Wanshitong office, a green-smoke factory and an alley. Shareability is 3 because the plot depends on Chinese dialogue.
- **One in Billions**: clay-look 3D with consistent characters from the tent to the cosmic finale, which is the strongest craft in the batch. The end song is credited to the band Joyside with thanks, so it was not treated as an unlicensed track.
- **Little Meng**: Meng Po comes from folk mythology, not a franchise, so the fan-work veto does not apply. The ending line ("帮我把电脑上的浏览记录删掉") gives the solemn handover its comic payoff.
- **Odd Pet Shop**: it scrapes the bar at 30. Completeness is 3 because it is one episode of a shop-visit series, a sequence of creatures more than a plot. It still has a payoff: customers toast with skewers while the takoyaki asks whether it will be eaten too.
- **Lu You and his cat**: a historical poet is not fan IP. The ink-wash style and the cat stay consistent across the market, the home and the snowy path. The joke rests on Lu You's real paired poems. The first of 《十一月四日风雨大作》 ends "溪柴火软蛮毡暖，我与狸奴不出门", and the second ends "铁马冰河入梦来".
- **Mateo & Pip**: wordless, so it reads in any language. The turn is a MISSING poster carrying the boy's own face. Originality is 3 because the look is close to a stock 3D-feature style. ArcaneWiz is an AI production studio, but the film is a story, not a service promotion: the description does mention the studio, but it has no offer or call to action.

Screened out or left uncollected:

- [牛奶为什么不能给牛喝？](https://www.bilibili.com/video/BV1ekE561EWk/) (Bilibili): built on the "小仙女" stereotype and framed around a woman in a sports bra being mocked. That is cheap meme bait under the owner's taste rule (`shock`/suggestive framing), so it was rejected whatever its craft.
- [BAR TROPICAL](https://vimeo.com/1234557966) (Vimeo): a well-rendered mood piece set to a song with lyrics, but there is no story arc to speak of. 3 / 3 / 4 / 4 / 3 = 27, review band, not collected.
- [My Friend Zup](https://vimeo.com/1190228582) (Vimeo): a boy's play-dough friend comes alive. Sweet but slight. 3 / 3 / 4 / 3 / 4 = 27, not collected.
- [The Cat and the Pigeon](https://vimeo.com/1178194172) (Vimeo): a grumpy cat and a pigeon at the window. A clear gag, but familiar. 3 / 4 / 4 / 3 / 4 = 29, not collected.
- 【糖果】by DiDi_OK (Bilibili, 9 minutes): the sampled frames were not enough to follow the satire, so it was not scored rather than guessed at.
- Bilibili results built on someone else's characters, for example Minecraft's Steve crossed with Boonie Bears ("史蒂夫速通狗熊岭"), were skipped as fan work without being played. Titles promising gore or shock ("当你抽干了他的血肉……") were skipped too.
- On the Douyin contest hashtag, almost every entry was a serialized 漫剧 episode, a PV or trailer, or a contest promotion. Trailers and unfinished series fail completeness and were not played.

Platforms without a pick this round:

- **Xiaohongshu**: search needs a login this browser does not have. The site support is ready, as a link-out card with no embed.
- **TikTok**: logged-out search failed.
- **Instagram**: redirects to login.

A logged-in session for these, or for Douyin search, would widen the next batch.

## Delivery and verification

- `node --test website/scripts/*.test.mjs` passes. It includes new tests for platform records and for the player refusing an address that does not carry the stored id.
- `npm run build` prerendered 811 routes.
- New Playwright tests (`landing.spec.mjs`, one each for Bilibili, Vimeo and Douyin) cover the card poster or text card, the "author · platform" credit, no player request before a press, the privacy notice, the creator link and the exact official player address after a press. They also check for no sideways scroll at 1440 and 390 px in light and dark. Their screenshots were looked at.
- On a local server with live network access, all five stored posters loaded. Pressing play loaded and played the real official players: Bilibili, Douyin's `open.douyin.com` player (portrait frame around a landscape film) and Vimeo.
