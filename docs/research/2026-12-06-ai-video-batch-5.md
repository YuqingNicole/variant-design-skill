# AI creative videos, batch 5 (2026-12-06)

On 2026-12-06 the owner asked: "继续抓一波 AI 视频素材进来，注意打标签先打好" (bring in another round of AI videos, and get the tags right first). This is the fifth hand-picked batch, after #376/#378 (X), #380 (Bilibili, Vimeo, Douyin), #386 (Bilibili, Vimeo) and #417 (Bilibili, X). Tagging was treated as part of acceptance: every pick's tag was decided from its 12-frame contact sheet and the maker's text, and then checked again against the sheet before the pull request.

The batch skips:

- every author already in the library;
- every candidate in `x-post-inbox.json` and `vimeo-video-inbox.json`;
- every candidate named in the earlier batch research docs and in #376, #378, #379, #383, #386, #390, #406–#408, #417, #418 and #420;
- @RoxaHQ.

## How it was done

- **Picked by hand** in Ego Lite on 2026-12-06. No likes, follows, comments or messages were sent.
- **Logins:**
  - **X:** the owner's logged-in session (Profile 1).
  - **Xiaohongshu:** the owner logged in to Profile 1 during the batch; search and note pages were read in that session.
  - **Douyin:** still not logged in. The search page shows only the footer and a login prompt, so Douyin was not used.
  - **TikTok and Instagram:** not checked again; batch 4 found them logged out.
  - **Bilibili and Vimeo:** read logged out.
- **Searches:**
  - **X:** the timelines of all 41 makers added in #421 (about 7 scrolls each), read for video posts since mid-August 2026.
  - **Bilibili:** AI短片 (by plays and by date), AI动画短片, AIGC短片, AI微电影, AI短片 获奖, AI MV 原创, AI音乐MV, AI定格动画 and 实拍 AI特效 短片, uploaded since 2026-09-15.
  - **Xiaohongshu:** AI短片 原创, AI动画短片, AIGC短片, AI MV 原创 and AI短片 获奖, video notes only.
  - **Vimeo:** search for "AI short film", "AI animated short", "AI music video" and "generative AI short".
- **Frames:** each candidate got a 12-frame contact sheet, taken at the midpoints of twelve equal slices of the video.
  - **X:** ffmpeg read the mp4 address that the syndication endpoint returns (the one `x-media.mjs` uses).
  - **Bilibili:** the `<video>` element was seeked and drawn to a canvas. The owner, cover, date and length come from `window.__INITIAL_STATE__.videoData`.
  - **Vimeo:** ffmpeg read the HLS stream named in the official player's config.
  - **Xiaohongshu:** ffmpeg read the note's video stream (from `__INITIAL_STATE__`), sending the site as Referer.
  - Only the contact sheets were kept, and they stay in the scratchpad.
- **Scores:**
  - Scores use the `video` rubric in `screening-rubric.mjs`: idea ×2, completeness ×2, craft ×2, originality, shareability.
  - Each set of scores was passed through `parseScreening` and `record`, the functions the pipeline uses, so the totals, bands and reasons are the code's own.
  - Accept is 30/40 or more, with idea and completeness at 3 or more. Review is 24–29.
  - For platform videos, the AI evidence is the maker's own text, recorded in `aiEvidence` (#405).
- **Where the records live:**
  - **Bilibili and Xiaohongshu picks:** `library-scores.json`, because neither platform has an inbox.
  - **X pick:** a `published` row in `x-post-inbox.json`.
  - **X and Vimeo review items:** `review` rows with a draft card, so `review-queue.mjs` can apply 收 or 拒.
  - **Bilibili and Xiaohongshu review items:** listed here only, as in #386 and #417.
- **Card text:**
  - All picks are `ai: true`, one per author.
  - The notes describe only what the frames, the on-screen subtitles and the maker's text show.
  - The English notes are marked draft.
- **Facets:** reviewed by agent from the frames: medium `film`, plus only the style values visible in the sheet. No techniques were set, because none of the listed motion techniques is the point of any pick.

## Published (7)

| Work | Platform | Author | Score (i/c/cr/o/s) | Tag | Why this tag, not the nearest one | Facets (styles) |
| --- | --- | --- | --- | --- | --- | --- |
| [《面子铺》](https://www.xiaohongshu.com/explore/6b11675100000000160081f4) | Xiaohongshu | 沙克星 | 5/4/5/4/5 = 37 | Live-action style | Photoreal faces and a rain-lit, lantern-lit shop, driven by dialogue and not cut to a song. It is not Animation: nothing is drawn or stylised, and even the masks are photoreal props. | photographic, warm, dark |
| [德古拉活了几百年 头一回遇上情敌](https://www.bilibili.com/video/BV1aQWB6sEEM/) | Bilibili | 贰毛AI | 5/4/4/5/4 = 35 | Animation | Flat, outlined 2D drawing throughout, with dialogue subtitles and no song. Only the last frame, a black-and-white photo, looks photographic, so it is not Live-action style. | illustrated, playful |
| [过来人 The OGs](https://www.xiaohongshu.com/explore/6ad12575000000000a01da25) | Xiaohongshu | 喆FILM | 5/4/4/4/5 = 35 | Music video | The maker wrote the rap song, and the film is its performance: mics, lyric subtitles, and a cut that follows the verses. The pictures are photoreal, but the Music video rule comes first, so it is not Live-action style. | photographic, warm, dark |
| [《未曾告别》](https://www.xiaohongshu.com/explore/69ac239f0000000015021934) | Xiaohongshu | 北海的波特 | 4/4/5/4/4 = 34 | Animation | Felt-and-clay puppets: knitted sweaters, clay faces, a yarn snowflake. It has no song structure, and its people are puppets, not photoreal, so it is not Live-action style. | texture, warm |
| [《完美偏差》](https://www.xiaohongshu.com/explore/6990980d000000000e03f6ff) | Xiaohongshu | 胖月亮工作室 | 5/4/4/4/4 = 34 | Animation | Clay stop-motion look in every frame, including the news anchor and the boy, so it is not Live-action style. It is a dialogue story with credits, not a song, so it is not Music video. | texture, warm, playful |
| [《死神也下班》](https://www.xiaohongshu.com/explore/6aedd96700000000240304f0) | Xiaohongshu | Afterframe | 4/4/4/3/4 = 31 | Animation | 3D cartoon characters (a big-eyed reaper, a ghost, stylised people) with no photoreal people, so it is not Live-action style. | rendered-3d, dark, playful |
| [Cat Tiger MV](https://x.com/YoheiFrame/status/2125124936436224068) | X | YOHEI SUDO (@YoheiFrame) | 4/4/4/4/3 = 31 | Music video | Made to a song: the post is titled "MV", tagged #AIMV and #AI音楽, and lists the cast like a music video. The masked gang is photoreal, but the song structures the piece, so it is not Live-action style. | photographic, dark |

AI evidence, all in the maker's own words:

- **《面子铺》:** "原创Ai短片《面子铺》" and #AI原创短片. The maker also says someone else copied and reposted the film, and that they are its original author.
- **德古拉:** "全片由即梦AI制作" (the whole film made with Jimeng AI).
- **过来人:** "策划｜词曲｜AI制作：喆FILM" and #ai说唱.
- **《未曾告别》:** the title says AI动画短片. Tags AI生成 and AI动画. The maker describes storyboards, style tests and generating the shots.
- **《完美偏差》:** the title says 获奖AI短片. The maker describes reworking images and keyframes, and the end card lists the AI toolchain.
- **《死神也下班》:** the title says 原创AIGC动画短片. Tags AI动画 and AI生成.
- **Cat Tiger:** #AIMV and #AI音楽 in the post. The bio reads "AIアニメ・映像制作".

Notes on judgment:

- **过来人:** the ten singers are figures from Chinese history (Du Fu, Su Shi, Liu Bang, Xiang Yu, Goujian, Cao Cao, Li Bai, Zhuge Liang, Sima Yi), plus Sun Wukong from a classic novel.
  - None is a modern person's likeness, and none is a franchise character, so the real-person and fan-work rules do not apply.
  - The lyrics are about work today, not about politics.
- **德古拉:** Dracula is Stoker's public-domain character. "Lao Wang" (老王) is the stock name for a neighbour in Chinese jokes, not a real person.
- **《面子铺》:** the tag #AI短电影CORE计划 belongs to a platform programme, not a tool sponsor. Batch 4 accepted Bilibili event tags on the same footing.
- **《完美偏差》:** posted in February 2026, so it is older than the rest. The maker lists the festivals it won (CIAFF, Chroma bronze and others). The post links its series, but it is the finished short, not a trailer.
- **Cat Tiger:** @YoheiFrame was already in the X author list (#421). The post has 8 likes, so the daily scan's likes gate would have skipped it.
- **Xiaohongshu links:**
  - They were added with the `xsec_token` from the share link; on 2026-12-06 the owner had every token stripped (it belongs to the logged-in account and expires), so the records hold the plain `/explore/<note id>` address. A viewer who is not logged in, or who is outside China, is sent to a rednote login page.
  - The poster is the platform's unsigned image address (`sns-img-qc.xhscdn.com/<path>?imageView2/2/w/640/format/jpg`), which returns 200 without a signature or Referer.

## Held for review (owner decides; not published)

| Work | Platform | Author | Score | Why held |
| --- | --- | --- | --- | --- |
| [HOLD](https://vimeo.com/1226946140) | Vimeo | Mudit Tewari | 5/4/5/4/4 = 36 | **Theme, not quality.** It is the strongest film found. A delivery rider in Seoul realises the woman at the door may mean to harm herself with what he brought; he refuses to hand it over and waits. Nothing graphic is shown, but the subject is self-harm, so the owner decides whether it belongs in the tab. Tag would be Live-action style. Row in `vimeo-video-inbox.json`. |
| [INCUBUS](https://x.com/JulienPrevostFR/status/2094500472539279433) | X | Julien Prevost | 4/4/5/4/3 = 33 | **Higgsfield festival.** It was made for the Higgsfield Global Film Festival. The festival badge is burned into every frame, and the post tags #HiggsfieldGFF and @higgsfield_ai. Row in `x-post-inbox.json`. |
| [KILL THE SUN](https://x.com/muchu2922/status/2126172093297623444) | X | muchu | 4/4/4/4/3 = 31 | **Higgsfield festival.** A Higgsfield Talent Contest entry, with the contest badge burned into every frame. Row in `x-post-inbox.json`. |
| [The Four Coats](https://vimeo.com/1230371270) | Vimeo | Mohamed khaled | 4/4/4/3/3 = 30 | **Higgsfield festival.** "Made for the Higgsfield Global Film Festival 2026". The three Higgsfield entries are held together so that one owner decision covers them all: is an entry to a tool company's festival an ad? Row in `vimeo-video-inbox.json`. |
| [The Odyssey](https://x.com/NemPerez/status/2094341580190896255) | X | Nem Perez | 4/4/5/3/4 = 33 | **Taste.** It ends on a bare-chested, blood-covered Odysseus after the suitors are killed. The post also argues against a current film adaptation and tags @elonmusk alongside the Grok model it credits. Homer is public domain. Row in `x-post-inbox.json`. |
| [NOOK · Crash Test](https://x.com/MetacoGen/status/2119456312123621834) | X | MΞTΛCO | 3/3/5/4/3 = 29 | **Review band.** A stylish 48-second chase that is a scene, not a story. The post says nothing about AI; the evidence is the author note from #421. Row in `x-post-inbox.json`. |
| [SILAS](https://vimeo.com/1221851238) | Vimeo | Rowan Wang | 3/4/4/3/3 = 28 | **Review band.** A wordless story about an old man and a wounded sparrow ("Fully AI-generated via Google Veo3"). Well shot, but familiar and slow. Row in `vimeo-video-inbox.json`. |
| [ROBOBIRD](https://vimeo.com/1231017557) | Vimeo | Santisteban Media | 3/3/4/3/3 = 26 | **Review band.** A robot and a bird in a wasteland, a premise seen many times. Row in `vimeo-video-inbox.json`. |
| [【一间梦】醉梦](https://www.bilibili.com/video/BV1bTxv61EXH/) | Bilibili | 见脚青AI | 4/3/4/4/3 = 29 | **Review band.** A banquet floods into a liquor bottle and the guests are swallowed: a strong surreal image about drinking culture. But it runs 61 seconds as a single vignette, and its only AI evidence is the channel name and the 【AI全民制作人】 event. No inbox. |
| [《婚》](https://www.xiaohongshu.com/explore/6ab6499b0000000018019623) | Xiaohongshu | 脑洞视界 | 4/3/4/3/4 = 29 | **Review band.** An ox demon's wedding party crosses a river on an angry pufferfish spirit. It is funny, but 80 seconds long, and the creature-myth look is a current trend. The script is credited to another account. No inbox. |
| [【立志成为恶兽】05](https://www.bilibili.com/video/BV1j3hd6wE1w/) | Bilibili | 立志成为恶兽 | 4/3/4/3/4 = 29 | **Review band.** Episode 5 of a series: two creature mascots in a photoreal xianxia world (HiShorts × updream contest). It needs the earlier episodes. No inbox. |
| [《换一种方式爱你》](https://www.bilibili.com/video/BV1r9n86gEnc/) | Bilibili | 小安造梦局 | 4/4/3/2/4 = 28 | **Review band.** A toddler who died comes back as her parents' next child. A moving idea in a default Pixar-like look. No inbox. |

## Owner decisions (2026-12-06)

The owner settled the held items the same day. Each decision is an owner-confirmed label in `website/content/benchmark.json` (`labelSource: "owner 2026-12-06 (review band, AI video batch 5)"`), except 《婚》, because the benchmark has no Xiaohongshu source.

- **HOLD: rejected.** The theme is self-harm, which does not suit an inspiration library, whatever the craft.
- **The three Higgsfield entries: accepted.** The owner's rule: a maker's own festival entry is not an ad when the post is about the film itself, not about selling the tool. Each post was read again in full on X (Profile 1) and on Vimeo:
  - **INCUBUS:** the post is about the film: the eleven-year-old premise, "I didn't make this to prove what AI can do. I made it to reach you", and a request to watch and comment. The festival gets one line of thanks plus #HiggsfieldGFF and @higgsfield_ai. It is about the film, so it is accepted.
  - **KILL THE SUN:** "This is the piece I submitted to the Higgsfield Talent Contest", then the story. About the film, so accepted.
  - **The Four Coats:** the Vimeo description is the logline and credits, with one line, "Made for the Higgsfield Global Film Festival 2026". About the film, so accepted.
  - All three went through `review-queue.mjs accept`. They are `ai: true`, tagged Live-action style (photoreal people and places shot like live action, with no song structure and nothing drawn, so not Music video or Animation), and have English notes marked draft.
  - Their notes were rewritten in three parts from the frames: the idea, then the elements on screen, then the technique.
  - `x-media.mjs` wrote the two X video records. Facets were reviewed by agent: medium `film`; styles `photographic` and `dark` for INCUBUS and The Four Coats, `photographic` and `retro` for KILL THE SUN.
  - The rule is in `docs/benchmark.md` and in the not-promo part of `PROMO_VIDEO` (`screening-rubric.mjs`), with these three posts as examples.
- **The Odyssey: rejected as `shock`.** It ends on a nude, blood-covered Odysseus.
- **The rest of the review band: rejected, below the bar.** NOOK · Crash Test, SILAS, ROBOBIRD, 【一间梦】醉梦, 《婚》, 【立志成为恶兽】05 and 《换一种方式爱你》.
- **Tag audit: unchanged.** The owner decided to leave `x-seiiiiiiiiiiru-880697`, `x-chetaslua-954771` and `bilibili-BV1a3th65EQb` as they are.

## Screened out

Vetoed, or scored below the bar:

- **Promo: creator programme or sponsor tag.**
  - Treasure of the Himalayas (@ChrisGwinnLA, #dreaminacpp).
  - 《天洞》 (Flicker2045, Xiaohongshu, #可灵AI创作者计划). A fine drawn short about a black hole over Paris; it would have been Animation.
  - 《我的身体先上班》 (雪青的青, Xiaohongshu, #即梦AI创作者成长计划).
  - Hanuman at the Sarayu (@minstorylab01): a CapCut × Seedance 4K watermark in every frame, and a default Pixar-like look.
  - The Chronicles of Bone (@Kavanthekid): a Magnific Original Series.
  - Crazy Rari (@fatboypink): #dreaminacreators and Showrunner posts.
  - @BGKuaci: Topview and Dreamina challenge tags.
  - @NVTDanh: #HiggsfieldPartner and #ElevenLabsAmbassador.
  - An Old Intruder (Vimeo): "in association with Google Inc.".
- **Commission:** Uncanny Harry's fisherman film was "commissioned by @Storybook as part of an anthology", so it falls under the commission rule.
- **Trailer:** HAUL prologue (@Diesol) ends on "Coming soon" and includes a gun to the head.
- **Suggestive:**
  - Ceres Heart episodes 7 and 8 (@RatteSub): sexualised framing of the angel girls.
  - 环环相扣 (爆笑AI剧场, Bilibili).
- **Gore, shock or horror:**
  - THOMAS H8TE (@MetaPuppet): a gun to the head, and a name written in blood.
  - CAPOLAVORO and RONIN (Vimeo): blood and nudity, and blood sprays.
- **Fan work or meme:**
  - 雷霆一班的显眼包 (蜗牛AI动画): Predator masks and a meme face.
  - Bilibili's 灭霸全家福 / 赵本山 / 奶龙 MVs: Marvel, a real comedian's likeness, and mascots.
  - Malfoy series.
  - 最后花园 (Plants vs. Zombies).
  - 大肥鱼 shorts.
- **Real people:** 黄仁勋 / 许家印 MVs.
- **Politics or war:** DiDi_OK's "如果世界真的是程序" (missiles, a war room).
- **Tutorials and tool posts:** @k_matsumaru's monthly workflow test, @PJaccetturo's lesson threads, the Xiaohongshu tutorials and brand-ad notes.
- **Platform event:** the fal hackathon winner (@documenteray), the same as the TapNow hackathon that batch 4 turned away.
- **Out of scope, AI as code:** @xinxuai's films that Claude wrote as code ("no video model"); the AI rule excludes these.
- **Below the bar:**
  - 我的家有4亿平米之F1马拉松 (沈清雪和她家): a short-drama gloss, about 26.
  - 稀有大爷 (失恋影视): talking heads.
  - 原始人面包 (奇趣橘子): a default look.
  - 《My color》, 《变成棍木》 and 女孩给神化妆: generic beauty faces, or an unrelated clip tacked on at the end.
  - 小人偷吃提拉米苏 (小厨灶灶): a familiar "tiny person" format, about 27.
  - Two Cups (@xinxuai): a 15-second single shot.
  - The turkey hotel-safety gag (@cfryant): 14 seconds, with no AI evidence in the post.
  - The XPRIZE submission (@karim_yourself): sponsor logos on the end card.

## Tag audit of the existing Videos entries (39)

The audit applied the same ordered rule (Music video → VFX → Live-action style → Animation) to every entry tagged Animation, Live-action style, Music video or VFX. It read each entry's notes and post text, and pulled frames for the doubtful ones. Nothing was changed; these go to the owner.

- **Likely mis-tagged:**
  - **`x-seiiiiiiiiiiru-880697` Let's repaint the world: Live-action style, probably VFX.** It is a first-person walk down a photoreal street where a fingertip turns a bicycle and a seedling into crayon drawings and chalk covers the road. The post is tagged #AIVFX. If the street is the author's own footage, rule 2 (VFX) applies before Live-action style. Only the maker can confirm whether the footage is real.
- **Tag right, scope worth a look:**
  - **`x-chetaslua-954771`, the penguin chick made by AI in Blender (Animation).** The notes say a model operated Blender to build and render the scene. The AI rule says "Code written by an AI that renders a scene does not count", so this entry may be out of the tab's scope, whatever its tag.
  - **`bilibili-BV1a3th65EQb`, Sisyphus's boulder hatches Sun Wukong (Live-action style).** The tag fits, but the poster's golden armour and feathered headband look like the Wukong of the game *Black Myth: Wukong*, not a neutral take on the novel. This is a possible fan-work question.
- **Checked and kept:**
  - **`x-haileyailabs-007302`:** a paper-cut girl on a photoreal desk with a hand drawing. The main character is drawn, so Animation stands.
  - **`bilibili-BV1kBNm6nEVG`:** photoreal food creatures, so Live-action style stands.
  - **`bilibili-BV1VKwSzJEhC` and `bilibili-BV19iLv6bEKh`:** drawn, so Animation stands.
  - **`x-japan_nobunaga-559624`:** 3D cartoon, so Animation stands.
  - **The other 31 entries:** their notes describe a look that matches the tag.

## Makers and feeds

- **X:** no new authors. The one X pick (@YoheiFrame) and the held X items come from makers already added in #421.
- **Vimeo:** two creator feeds were added to `vimeo-discovery.json`, both with `requireAiText`:
  - Mudit Tewari (HOLD);
  - Mohamed khaled (The Four Coats).
- **Bilibili and Xiaohongshu:** these have no feed mechanism, so their makers are recorded here only.

## Gaps

- **VFX is still empty.** No candidate was real footage with an AI effect at the bar. The closest is the existing seiiiiiiiiiiru entry, which the audit flags.
- **Platform spread: Xiaohongshu 5, Bilibili 1, X 1.** Xiaohongshu was the richest source this time. Its links ask logged-out visitors to log in.
- **The three Higgsfield festival entries** were accepted by the owner on 2026-12-06 (see Owner decisions).

## Verification

- `npm test --prefix website`: 281/281 pass.
- `node website/scripts/review-queue.mjs list` shows the eight new review rows:
  - X: 2094500472539279433, 2126172093297623444, 2094341580190896255 and 2119456312123621834;
  - Vimeo: 1226946140, 1230371270, 1221851238 and 1231017557.
- `node website/scripts/reference-facets.mjs` reports no facet problems.
- All seven poster addresses return HTTP 200: the Bilibili cover, five Xiaohongshu covers, and the X poster that `x-media.mjs` wrote.
