# AI creative videos, batch 3 (2026-12-01)

The owner asked on 2026-12-01: "继续抓一波 AI 视频素材进来" (bring in another wave of AI video material). This is the third hand-picked batch, after #376 and #378 (X) and #380 (Bilibili, Vimeo, Douyin). The batch skipped every author already in the library and every candidate in `x-post-inbox.json` and `vimeo-video-inbox.json`.

## How it was done

- Picked by hand in Ego Lite on 2026-12-01. No likes, follows, comments or messages were sent. Bilibili and Vimeo were browsed logged out, and X through the owner's logged-in session.
- The machine was under heavy load (load average 15–21), so X search pages often hung. The browser was also handed to the owner for a while. X therefore got fewer searches than planned.
- Frames:
  - **Bilibili:** the page's `<video>` was seeked to 12 points spread over the whole length, and each point was screenshotted with danmaku and controls hidden. The owner, cover, date and length come from `window.__INITIAL_STATE__.videoData`.
  - **Vimeo:** the official player was played muted at 2× and screenshotted at 12 points.
  - **X:** frames were read from the syndication endpoint, as `x-media.mjs` does.
  - Nothing was kept but the contact sheets, which stay in the scratchpad.
- The notes describe only what those 12 frames, the on-screen subtitles and the author's description show. They make no claim about audio or about frames that were not inspected. Scores are curatorial judgments, computed with `screening-rubric.mjs` (`video` rubric: accept ≥ 30/40 with idea and completeness ≥ 3, review 24–29).
- The two Vimeo films and the Vimeo review item went through `vimeo-publish.mjs` `run()`, with the verdict supplied by hand in place of the model's answer. The candidate rows are in `vimeo-video-inbox.json` with feed `manual`. Bilibili has no inbox (as in #380), so its scores are recorded here.
- All picks are `ai: true`, one per author. Their English notes are marked draft until reviewed.

## Published (8)

| Work | Platform | Author | Tag | AI evidence | idea / completeness / craft / originality / shareability | Total |
| --- | --- | --- | --- | --- | --- | --- |
| [Sisyphus's boulder hatches Sun Wukong](https://www.bilibili.com/video/BV1a3th65EQb/) | Bilibili | 张拉灯 | Live-action style | Tags AI短片, 原创; AI全民制作人, #SpecialForAAIFF | 5 / 4 / 4 / 4 / 4 | 34 |
| [Physicists play hide-and-seek in units](https://www.bilibili.com/video/BV1fZJ26mEiY/) | Bilibili | 言吾言_ | Live-action style | Tags AI短片, AI演绎小剧场 | 5 / 4 / 4 / 4 / 4 | 34 |
| [《天堂办事处》 Heaven Affairs Office](https://www.bilibili.com/video/BV1VKwSzJEhC/) | Bilibili | 柔树特效 | Animation | Bilibili AI creation contest (B站AI创作大赛), tag AI | 5 / 4 / 4 / 4 / 4 | 34 |
| [《百岁幼儿园》 Centenarian Kindergarten](https://www.bilibili.com/video/BV1CTApzoEVd/) | Bilibili | 2xLabs | Live-action style | AI creation contest; tags AI短片, AIGC; an AIGC team in the credits | 5 / 4 / 4 / 4 / 3 | 33 |
| [《守夜人与摇篮曲》 Night Watchman's Lullaby](https://www.bilibili.com/video/BV1yxr9B8EjY/) | Bilibili | 疯四娘 | Live-action style | Title "AI电影短片"; description: three weeks with AIGC | 5 / 4 / 4 / 4 / 3 | 33 |
| [The Giant Search](https://vimeo.com/1148656480) | Vimeo | MAGU | Live-action style | Description: "developed entirely using artificial intelligence" | 4 / 4 / 4 / 4 / 4 | 32 |
| [《纸手机》 Paper Phone](https://www.bilibili.com/video/BV1tFApzYEPb/) | Bilibili | WAI-你听 | Live-action style | AI creation contest; tags AI, 可灵AI | 4 / 4 / 4 / 3 / 4 | 31 |
| [All swipe. No fight](https://vimeo.com/1179385160) | Vimeo | Danny Sangra | Live-action style | Description: "Made with AI" | 4 / 3 / 4 / 5 / 4 | 31 |

Notes on judgment:

- **Sisyphus**:
  - Greek and Chinese myths are public-domain folklore, not a franchise, so the fan-work veto does not apply.
  - Sisyphus is an old man in a toga. Nothing in the frames is framed suggestively.
- **Physicists**: a standalone episode of a series (episode 2 is BV1teWZ6BEkL). It has its own set-up and payoff, so completeness was not lowered for the series.
- **Heaven Affairs Office**: labelled episode 1, but its story closes with the wedding and the goodbye.
- **Night Watchman's Lullaby**:
  - The description credits its inspiration, a feature in 人物 magazine.
  - The AI in the film is called "小爱老师". It is not presented as a product, and nothing is offered.
- **Paper Phone**: the tags name 可灵AI and TapNow among other tags. That counts as naming tools in passing, not as a promotion.
- **The Giant Search**:
  - Craft is 4, not 5: the giant has short dark hair in the early shots and curly blond hair in the later ones.
  - MAGU is a production company, but the description offers no service and names no client.
- **All swipe. No fight**: a trailer *parody*. The trailer form is the joke, and the piece is finished as it is. It is not a trailer for another work, so the trailer exclusion does not apply. Completeness is 3 because the piece has no story ending.

## Held for review (not published)

| Work | Platform | Author | Scores | Total | Why held |
| --- | --- | --- | --- | --- | --- |
| [《标签》 Labels](https://www.bilibili.com/video/BV1dChQ6XEaS/) | Bilibili | ZLpppppppppppppp | 4 / 4 / 4 / 4 / 4 | 32 | Scores in the accept band, but the frames carry the watermark "星辰岭Starrr", which is not the uploader's name. The end card says "制作 Zp", so the account was probably renamed, but the original author is not confirmed. In the film, labels come true ("FRAGILE", "XXL", "Take me home"), and the shop turns out to be inside a snow globe. |
| [当你住在一个十万人的宿舍](https://www.bilibili.com/video/BV1kkzfBKEMG/) | Bilibili | 阿丸焖居 | 4 / 3 / 4 / 4 / 4 | 30 | Pixel-art gag about a dorm of 100,000 people. Same problem: the watermark reads "星辉绿野", not the uploader's name. Completeness 3: a string of vignettes. |
| [《婚姻有效期》](https://www.bilibili.com/video/BV1W1FiztEqN/) | Bilibili | 假想核儿 | 4 / 4 / 3 / 4 / 3 | 29 | A marriage must be renewed every seven years. The look switches between felt or clay and photoreal shots, and a branded cola bottle appears. |
| [this is where](https://vimeo.com/1076812677) | Vimeo | Kavin Kapoor | 3 / 4 / 4 / 3 / 3 | 28 | A relationship told through places. A mood more than a premise. Row in `vimeo-video-inbox.json` with a draft card. |
| [《Him》](https://www.bilibili.com/video/BV1Zfz7BVEHx/) | Bilibili | Kesynuj | 3 / 4 / 4 / 3 / 3 | 28 | An homage to *Her*. The end card lists five video models. |

### Owner decision (2026-12-02)

All five rejected, following the recommendation. 《标签》 and 《十万人宿舍》: the watermark does not match the uploader, so the maker cannot be confirmed. 《婚姻有效期》, this is where and 《Him》: below the bar. The Vimeo row was decided with `review-queue.mjs`; the Bilibili items have no inbox row. All five are confirmed reject labels in `website/content/benchmark.json`.

## Screened out

Scored:

- [Golden Hour](https://x.com/ShamiWeb3/status/2114529703969329294) (X, @ShamiWeb3): veto `promo`. Made for Pollo AI's #OneMinuteIn campaign, with the Pollo.ai watermark in every frame.
- [Cat and "mouse" in real footage](https://www.bilibili.com/video/BV1rfeuzYE8S/) (Bilibili, 无敌小小豆w): the only VFX candidate found, made from real cats and a chinchilla with AI effects. 3 / 3 / 3 / 3 / 4 = 25, below the bar. Low-resolution composites and a string of gags, from 2025-08.
- [逃离大模型](https://www.bilibili.com/video/BV1LYFhzwE3w/) (Bilibili, music story): 3 / 3 / 4 / 3 / 3 = 26. The idol's costume and floating poses lean toward sexualised framing.
- [梦想边缘](https://www.bilibili.com/video/BV1Y2LE6mENY/) (Bilibili, music video): 2 / 3 / 4 / 3 / 3. A stage performance with no idea beyond it, and the idea floor was missed.

Rejected on metadata, not played:

- 《老秦》 (SillyZ_Official): veto `promo`, tagged with the seko creator programme (seko有点东西创作者计划).
- 老白的分镜 (算法善恶): a demonstration from the author's paid storyboard course.
- 《My color》: carries a brand tag (得物).
- 《入彀》: horror, and the description warns of frightening content.
- 大坝来了只小企鹅: Delta Force (三角洲行动) game characters, so fan work.
- 我爸给我发了6块钱: its characters are borrowed from other uploaders.
- 《笑症》: a 19-minute thriller in two parts.
- 《起跑线》: the same account's next short is political.

X:

- Most keyword results were fan work: Harry Potter "Malfoid" episodes (@polijus8654, @lilmovieperp), Berserk (@bluehorizon_ai), Jujutsu Kaisen (@andre_shifu).
- Others were tool promotion (@DropzyID for Akool; @higgsfield, a tool company's own films), news (@minchoi) or reposts (@lexx_aura).
- Curious Refuge's ant short by Karsten Winegeart is a repost. The maker posts on Instagram, not X, so there was no X post to trace it to.
- Paul Trillo's "Absolve" is real Louvre footage with AI effects, but it is an official music video for the musician Jacques, and the scope excludes official music videos.

Vimeo:

- COPIAS: cut to other artists' songs.
- Balming Tiger and José González: official music videos.
- THE EGGREGORES' THEORY: 15 minutes, and the description does not say AI made it. It was not played.

## Gaps

- **No VFX or Music video pick.** The one real-footage VFX candidate scored 25, and the MVs found were stage performances or official videos.
- **No X pick this round.** The batch is six Bilibili films and two Vimeo films.
- **No new X authors or Vimeo creator feeds.** The two Vimeo makers now have a film in the library. `vimeo-discovery.json` says a feed then only serves the one-per-maker rule, so adding theirs would do nothing. Kavin Kapoor has one film in the review band, which is not enough to add his feed.

## Verification

- `npm test --prefix website`: 249/249 pass.
- All eight stored posters return HTTP 200: six Bilibili `@640w_360h_1c.webp` covers fetched without a Referer, and two Vimeo oEmbed thumbnails.
