# AI creative videos, batch 4 (2026-12-04)

On 2026-12-04 the owner asked: "视频可以补充一套看看" (add another set of videos). This is the fourth hand-picked batch, after #376 and #378 (X), #380 (Bilibili, Vimeo, Douyin) and #386 (Bilibili, Vimeo). The batch skips:

- every author already in the library;
- every candidate in `x-post-inbox.json` and `vimeo-video-inbox.json`;
- every candidate named in the earlier batch research docs.

## How it was done

- **Picked by hand** in Ego Lite on 2026-12-04. No likes, follows, comments or messages were sent. X was browsed through the owner's logged-in session. Bilibili and Vimeo were browsed logged out.
- **Logins checked:**
  - **Xiaohongshu (rednote), TikTok and Instagram:** not logged in. Each shows a "Log in" button; Instagram shows only saved-account pickers.
  - **Douyin:** not logged in. Its home page opens, but search asks for a QR or SMS login ("登录后即可搜索更多精彩视频").
  - None of the four was used.
- **Searches:**
  - **Bilibili:** keywords AI短片, AI短片 原创, AI动画短片, AI MV 原创, AI创作大赛, AIGC短片 剧情, plus four searches for real footage with AI effects. Sorted by relevance and by plays, uploaded since 2026-06-01 (the effects searches since 2026-05-01).
  - **Vimeo:** every feed in `vimeo-discovery.json`, read through its public RSS and oEmbed.
  - **X:** twelve searches, including "AI short film", "AI music video", AIアニメ 短編, AI短片 and "real footage" AI VFX. Five of the twelve timed out.
- **Frames:** each candidate got a 12-frame contact sheet, taken at the midpoints of twelve equal slices of the video.
  - **Bilibili:** the `<video>` element was seeked, with danmaku and controls hidden. The owner, cover, date and length come from `window.__INITIAL_STATE__.videoData`.
  - **Vimeo:** the official player was played muted at 2×.
  - **X:** ffmpeg read the frames from the mp4 address the syndication endpoint returns, which `x-media.mjs` also uses.
  - Only the contact sheets were kept, and they stay in the scratchpad.
- **Notes and scores:**
  - The notes describe only what the frames, the on-screen subtitles and the maker's text show. They make no claim about audio.
  - Scores use the `video` rubric in `screening-rubric.mjs`: idea ×2, completeness ×2, craft ×2, originality ×1, shareability ×1. A total of 30/40 or more, with idea and completeness at 3 or more, is accept; 24–29 is review.
  - For platform videos, the AI evidence is the maker's own text (#405).
- **Where the scores live:**
  - **Bilibili picks:** they have no inbox, so their scores are in `library-scores.json`, with the AI evidence in `aiEvidence`.
  - **X pick:** it has a `published` row in `x-post-inbox.json`.
  - **Review items:** they are `review` rows with a draft card, so `review-queue.mjs` can apply the owner's 收 or 拒. Bilibili review items have no inbox, so they are listed here only, as in #386.
- **Card text:** all picks are `ai: true`, one per author. Their English notes are marked draft.

## Published (6)

| Work | Platform | Author | Tag | AI evidence (maker's text) | idea / completeness / craft / originality / shareability | Total |
| --- | --- | --- | --- | --- | --- | --- |
| [地震的 30 秒是我此生暴富的唯一机会](https://www.bilibili.com/video/BV1E8hi67EiZ/) | Bilibili | 苹果箱AppleBoxFilm | Live-action style | Description: made with "现有的 AI 技术"; tags AI, AIGC; "APPLE BOX A+I" watermark | 5 / 4 / 5 / 4 / 4 | 36 |
| [李白不肯走，汪伦快破产了《李兄，你几时走？》](https://www.bilibili.com/video/BV19R1xz8ETr/) | Bilibili | 情绪小半杯 | Music video | Title tags #AI动画 and #原创音乐 | 5 / 4 / 4 / 3 / 4 | 33 |
| [《屿安》](https://www.bilibili.com/video/BV13Eeb6pET4/) | Bilibili | Keemay不爱吃西瓜 | Animation | Title "AI动画风格短片"; tags AI动画, AIGC; HiShorts! × updream AI短片大赛 | 4 / 4 / 4 / 5 / 3 | 32 |
| [MV《敕勒川》](https://www.bilibili.com/video/BV1sWsH6YEW4/) | Bilibili | 时光流逝工作室 | Music video | Description: "画面与声音由 AI 生成"; lists Suno, Seedance 2.0 and Jimeng 5 | 4 / 4 / 4 / 4 / 3 | 31 |
| [《木兰无名》](https://www.bilibili.com/video/BV1T317zZErt/) | Bilibili | Before0116 | Live-action style | Description: one person, made with AI from script to generation; tags AI短片, AIGC | 4 / 4 / 4 / 4 / 3 | 31 |
| [The Cat Does What It Wants](https://x.com/99bubbls/status/2118889916322947383) | X | 99bubbls | Music video | Post: "Made with AI" | 4 / 4 / 4 / 3 / 3 | 30 |

Notes on judgment:

- **地震的 30 秒**:
  - AppleBox is a production studio. The description mentions client work in passing ("商业项目的缝隙"), but the film is its own and offers no service or client.
  - The frames build up to coin-pusher machines and a closing title. The film jokes about greed and shows no disaster footage or injuries.
- **李白与汪伦**:
  - Originality is 3 because the glossy 3D cartoon look is close to a model default.
  - The idea, the poem retold from the host's side, is what carries the film.
- **《屿安》**:
  - A student work. The report letter accuses a coach of an "improper relationship" with a student, and the framing is not suggestive.
  - Shareability is 3: it runs 12½ minutes and is quiet.
- **《敕勒川》**:
  - History, not a franchise.
  - The end card lists the source of every scene, and the description says which lines are invented.
- **《木兰无名》**:
  - Mulan is a public-domain legend, so the fan-work veto does not apply.
  - The war wounds (a bloodied blade, a mud-and-blood face) are brief and not dwelt on, so the gore veto does not apply.
- **The Cat Does What It Wants**:
  - The ending (a wolf, then an empty bowl) is sad but not graphic.
  - The cat is a generic ginger tabby, not a franchise character.
  - The account has few likes (9 on this post), so it was added to the X authors list as a library author.

## Held for review (owner decides; not published)

| Work | Platform | Author | Scores | Total | Why held |
| --- | --- | --- | --- | --- | --- |
| [名片交换](https://www.bilibili.com/video/BV19pn86hEUJ/) | Bilibili | 俊俊和朗朗 | 5 / 4 / 4 / 4 / 5 | 35 | **Scope, not quality.** The joke is that a dog and cats sniffing each other is a "business card exchange" (这是我的名片 / 你读出来了？), with bilingual subtitles. It is photoreal and very funny, and has 5.5M plays. But the only AI evidence is the event tag "AI原创短片大赏". The channel bio says the black-and-white cat, the white cat and their owner are real ("黑白=俊俊/白猫=朗朗/主人=林"), so this may be real footage with captions, or real cats animated with AI. Not confirmed. |
| [Adiós, Papi](https://vimeo.com/1221935241) | Vimeo | AI25.Studio | 4 / 4 / 4 / 3 / 3 | 30 | It scores in the accept band, but the description reads like a studio case study ("Scope: Full AI film production, VFX, editing, colour and sound. Tools / pipeline: …"). The plot is a quiet revenge on a cheating boyfriend; the frames imply she leaves him by a desert road. Row in `vimeo-video-inbox.json`. |
| [江边小卖部](https://www.bilibili.com/video/BV1ZiKS6pE5a/) | Bilibili | 檐上大人 | 4 / 4 / 3 / 4 / 3 | 29 | A clay-style shopkeeper whose coins turn into ring-pulls and river litter. He turns out to be the river's guardian. The look switches between clay and paper-cut styles, and one sampled frame was black. |
| [《墨戏》](https://www.bilibili.com/video/BV1gpkrzoEbh/) | Bilibili | 柔情也风情 | 3 / 4 / 4 / 4 / 3 | 29 | Ink-wash Peking opera: a 武生 drives off buyers with an ink spear and then turns away an advertiser. The look is fine, but tradition against capital is a familiar idea. |
| [小时候可爱的语言系统belike](https://www.bilibili.com/video/BV1by1szEEL5/) | Bilibili | AI由爱生成 | 4 / 3 / 4 / 2 / 5 | 29 | A girl's literal readings of what adults say, set to a song (2.1M plays). It is a string of vignettes, and the cute-child look is a model default. |
| [EL FUTBOL](https://vimeo.com/1181653554) | Vimeo | Cadmo Quintero | 3 / 4 / 4 / 4 / 3 | 29 | An old artist reflects on football, in a documentary-like vertical film. It is a mood more than a premise. Row in `vimeo-video-inbox.json`. |
| [みくまり、のち晴れ。～父の軽トラック～](https://x.com/piichanmanz/status/2122202889292857704) | X | あかぎみつは (@piichanmanz) | 3 / 4 / 4 / 2 / 3 | 27 | A quiet homecoming with a water spirit, one episode of a series. The post does not say AI; the author's bio does ("experimenting with storytelling and visual expression using generative AI"). The anime look is close to a model default. Row in `x-post-inbox.json`. |

### Owner decision (2026-12-04)

All seven rejected. 名片交换: AI authorship is unconfirmed, and the channel posts its real cats. Adiós, Papi: it reads as a studio commercial case study. 江边小卖部, 《墨戏》, 小时候可爱的语言系统, EL FUTBOL and みくまり、のち晴れ。: below the bar. The X and Vimeo rows were decided with `review-queue.mjs reject`; the four Bilibili items have no inbox row, so this section is their record. All seven are confirmed reject labels in `website/content/benchmark.json`.

## Screened out

Scored or played:

- [Date!](https://vimeo.com/1048601529) (Vimeo, TOTM): the "date" turns out to be An Jung-geun's assassination of Itō Hirobumi at Harbin on 1909-10-26. Held out as a real political killing, with a profane last line. Not scored.
- [他们或许早已来过地球](https://www.bilibili.com/video/BV1A3Eb6PE5v/) (Bilibili, 探员X): a real-footage UFO mockumentary with Seedance shots, the only VFX candidate that got as far as frames. Generic found footage: 3 / 2 / 3 / 2 / 3 = 21.
- [没逝](https://www.bilibili.com/video/BV1y4446XEYd/) (Bilibili, HUAN的克隆体): an AI sci-fi comedy about immortality. The 12 frames did not show the premise clearly enough to score, so it is not collected.

Rejected on the maker's text or tags (not sampled):

- 你觉得今天是一个适合偷懒的日子… (Din-ny): tagged fetish.
- 用AI还原了当年实拍特摄质感 (茹宝的光): Ultraman, so fan work.
- 前方黑雾山畜产宿舍 (8号云端自在岛): horror series.
- 查理？把一生的默契织进云端 (上分吧Pt): AI likenesses and voices of Buffett and Munger, two real people.
- 《许愿池》 (编导爱德华): batch 3 already turned this account away for its political shorts, and its "追星中国" short shows up in these results too.
- 【糖果】人类就要冲出太阳系了 (DiDi_OK): the author's only X row was a BytePlus-sponsored showcase, so the author was skipped.
- 即兴演奏家's Japan MVs: national and political satire.
- 马尔芙小姐 (Foyege): Harry Potter fan work. The X series by @damonframes is "inspired by" it.
- 树脉 (多多GemosDodo): real footage with an AI light effect, the closest VFX fit. But it runs only 17 seconds and the description is a download link for the author's Skill (promo).
- Bilibili VFX searches (实拍+AI, AI特效 实拍): almost all tutorials, Seedance tests, ads or official MVs.

X:

- @_CrownDEX "The Empty Seat": already in the inbox, and posted under #dreaminacreators.
- @_Meltix_ 魔法少女マジカル☆リベンジ: made at a TapNow hackathon and tagged @TapNow_AI #TapNowTokyo, a platform collaboration.
- @lb1800 死神·名单先生: the post presents the short as a showcase for the MAGI-2 video model (promo).
- @higgsfield_ai "Inside AI": a tool company's own film.
- @Zarnab_with_Ai: posts that share prompts.
- @boys2fem "PIZZA" and @EndFolding79421 "DO YOU HAVE A BOYFRIEND?": suggestive or horror.
- @MIZNOM: a trailer.
- @kuusoujikan "Giant High School Girl": a series episode, with framing that leans on the girl.

Vimeo:

- Most creator feeds have nothing new since batch 3, or post only reels, experiments and spec ads (Felipe Valério, Roxanne Ducharme, Sean Hagag).
- SALAMANDER GIRL (Rokuro-Kobo) is already in the inbox.
- Every Petal (AI25.Studio) is a tribute commissioned by one family.

## Gaps

- **VFX is still empty.** The real-footage-plus-AI candidates were tutorials, model tests, a 17-second effect tied to a Skill download, or generic found footage. Nothing had an idea that would carry a short.
- **Platform spread is uneven: 5 Bilibili and 1 X.** Both Vimeo candidates landed in review. Xiaohongshu, Douyin, TikTok and Instagram could not be used without a login.
- **Music video, which had one entry, gains three.**
- **New makers:** @99bubbls was added to the X authors list. No Vimeo creator feed was added: both Vimeo makers in review (Cadmo Quintero, AI25.Studio) already have feeds, and Bilibili has no feed mechanism.

## Verification

- `npm test --prefix website`: 279/279 pass.
- All seven stored posters return HTTP 200:
  - five Bilibili `@640w_360h_1c.webp` covers, fetched without a Referer;
  - two Vimeo oEmbed thumbnails, for the review drafts.
- The X pick's video record was written by `node website/scripts/x-media.mjs`.
- `review-queue.mjs list` shows the three new review rows: 2122202889292857704, 1181653554 and 1221935241.
