# AI creative shorts found on Threads, 2026-11-29

The owner requested an Ego Lite browse of Threads and a selection for the existing Videos library. This was a small, manual browsing session, not a new crawler or a change to the weekly discovery service. The 2026-11-29 owner standard in `docs/benchmark.md` applies: finished original shorts, no tool demos, course promotions, borrowed characters or shock endings. Scores are curatorial judgments computed with `screening-rubric.mjs`, not measured quality or popularity.

## Collected

| Work | Original Threads discovery | Playback source | Score |
| --- | --- | --- | --- |
| Nice Shower — Niceaunties / Wenhui Lim | [Original post](https://www.threads.com/@niceaunties/post/DfugEc0jLH1) | [Artist's X release](https://x.com/niceaunties/status/2121622857008685124) | 31/40, accept |
| Come Find Me — Zoe Teo | [Original post](https://www.threads.com/@thezoeteo/post/DgNmatZkkQ3) | [YouTube release linked by the author](https://www.youtube.com/watch?v=IvUHYgDjSl4) | 30/40, accept |

Both records carry `ai: true`, the Animation tag, bilingual notes and a `via` link to the Threads post. The first uses the existing X media support; the second uses the existing YouTube embed. No third-party footage, screenshots or replacement thumbnails are committed or hosted by this project. This editorial batch does not change the runtime or its version.

### Nice Shower

The roughly 14-second short gives bathroom objects faces and stretches an auntie's face like a translucent membrane. The coherent glass and jelly material, distinct object gags and return to the face make it a compact constructed scene. Completeness is only 3/5: this is a visual gag, not a developed narrative. The other dimensions are idea 4, craft 4, originality 5 and shareability 4.

AI provenance is explicit on [the artist's own portfolio](https://www.niceaunties.com/), which identifies Wenhui and describes using AI for the Auntieverse. The Threads profile links [the artist's link page](https://arte.bio/niceaunties); its Socials section links the X account. The X release has the same title and footage. The artist identity was checked through those links rather than inferred solely from a matching handle.

The Threads player was played through more than 12 of approximately 14.35 seconds, with opening, middle and ending frames inspected in Ego Lite. The playful distortions are part of the material treatment; no injury or gore was observed. Cuts and consistent art direction support `humanChoices: true`; this does not claim access to production files.

### Come Find Me

The original author's Threads post directly links the YouTube release and describes storyboarding, generating scenes, music and editing. The public YouTube description identifies AI-assisted filmmaking and names the tools in its credits. It is a finished contest entry with an authored story, rather than a tutorial, a tool feature demonstration or an advertisement. Contest branding remains in the author's player; it is not removed or presented as our work.

A mother-child opening leads to a cracking glass bridge above a volcanic chasm and a hospital reunion. The strongest choice is making anxiety into physical terrain, with footsteps, close-ups and wide views serving the same story. The familiar family/afterlife premise keeps originality at 3/5; the slower drama keeps shareability at 3/5. Idea, completeness and craft are each 4/5. This reaches the collect threshold without treating AI realism alone as the idea.

The source player was played through 190 of 193.48 seconds, with frames inspected near 5, 25, 50, 75, 100, 125, 150, 175 and 190 seconds. The latter part was played at 1.5×. The assessment covers sampled visual observations, the public description and author statements; it makes no claims about audio quality or every intermediate frame. YouTube oEmbed confirmed that the public video is embeddable and attributes it to Zoe Teo's channel.

## Screened out or left uncollected

- [The Art Chippa](https://www.threads.com/@gossipgoblin/post/DgIcJq5Ejzu) initially looked promising for its original fantasy court. Playback through 173 of 175.73 seconds revealed a courtier sent toward a shredder and a threat to put another character in next. Its [X counterpart](https://x.com/Gossip_Goblin/status/2125261471915385272) is recorded as rejected with the shock veto so future discovery does not silently republish it.
- [My Person](https://www.threads.com/@dyyhoang_aiworker/post/DfNBrSxkj7E) has clear character staging and affectionate everyday gestures. The sampled scenes did not establish a sufficiently distinctive idea for this batch; no final numeric screening or publish decision was fabricated. The original creator's [portfolio](https://dyyhoang.vercel.app/classic) was checked.
- [The Christmas-market grandma and dachshund post](https://www.threads.com/@dream_crafted_ai/post/DgQney_jfAp) primarily promotes a paid mini-movie challenge. Not collected.
- [The Pixar-style character sheet](https://www.threads.com/@ayush_creates.ai/post/DgPCuXLgU_x) promises a future short; it is not a finished film. Not collected.
- [The duck, bird and cat repost](https://www.threads.com/@vyzual.ai/post/DgUc7EVFHJK) credits another account. The original filmmaker was not confirmed, so it was not collected.

The session also skimmed unrelated search results and promotional posts. Those caption-only skips are not represented as fully watched or scored films. No likes, follows, comments, reposts or direct messages were sent.

## Verification

- The website's 230 existing unit tests passed after the first entry. All 25 focused content, section, X media and YouTube publish tests passed for the complete batch; the final production build prerendered 807 routes.
- In Ego Lite against the production build on localhost, the Nice Shower page displayed its AI label and the native video advanced beyond four seconds with no media error (14.396-second source, readyState 4). The Chinese Come Find Me page displayed its notes, AI label and Threads attribution; clicking play loaded the matching YouTube nocookie embed and its video player rendered.
- Remote CI and production results are recorded in the pull request. These browser checks are desktop only; mobile is left `not-tested` in the data.
