# Filmed-video audit (2026-12-16)

On 2026-12-16 the owner asked: "有一些明显是拍出来的视频 就不要作为素材加入了，删一删". Videos that were obviously shot with a phone or camera should not be material on the site. This audit checked every published entry that carries video and took down the clearly filmed ones. It also added a screening veto so that new filmed videos stop coming in.

## Method

- **Scope.** Every entry in `website/src/inspiration-data.ts` with video media:
  - X posts with a `video` in `x-media.json`;
  - `platform-video` entries (Vimeo, Xiaohongshu);
  - `youtube-video` entries;
  - `threads-post` entries.
- **X videos.** For each one, `ffmpeg` read four frames from the stored mp4 (the `feed` rendition where there is one) at 3 %, 35 %, 65 % and 95 % of its length. The frames went onto 6-entry contact sheets. Every sheet was looked at, and the post text was read for anything ambiguous. Eight more frames were pulled for four borderline entries.
- **Other platforms.** The four Vimeo videos and two YouTube videos were judged from their stored poster or thumbnail plus the entry's own description and `ai` flag. The two Xiaohongshu and three Threads videos were judged from the description and `ai` flag only, because there is no stored media to pull frames from. All eleven are generated (AI) shorts, except Hitoshi Morita's *shiritori* (Vimeo), which is rendered 2D and 3D motion design.
- **Frames.** They were kept in a session temp directory outside the repo and are not committed.
- **Criteria** (the task brief):
  - **Filmed (remove):** a phone pointed at a screen; camera footage of a physical poster, print, object, installation, event or room; vlog or behind-the-scenes clips; real people filmed.
  - **Keep:** screen recordings, rendered or exported motion, generated video, WebGL or creative coding, and animation.
  - **Unsure:** a mixed piece, or a filmed physical piece where the design is the point and the footage is clean. These are listed below for the owner, not removed.
- **Earlier owner decisions win.** An entry the owner explicitly kept or accepted as filmed footage before today is listed as unsure, not removed, even where it meets today's rule. Reversing a recorded owner decision is the owner's call.

## Counts

| Section | Video entries checked | Removed | Unsure |
|---|---|---|---|
| Design and Design in motion: X posts | 204 | 10 (5 on 2026-12-16, 5 from the unsure list on 2026-12-17) | 7, all decided on 2026-12-17 |
| Design in motion: platform videos (Vimeo *shiritori*, two Xiaohongshu) | 3 | 0 | 0 |
| Videos tab: X posts | 36 | 0 | 0 |
| Videos tab: Vimeo, YouTube, Threads | 9 | 0 | 0 |
| **Total** | **252** | **10** | **7 → 5 removed, 2 kept** |

Nothing filmed was found on the Videos tab. Live-action-looking items there are generated: the Higgsfield festival entries, the *Treasure of the Himalayas* and fisherman shorts, *Prakash Bharati*, *What's the Job?* and others. Every one carries AI evidence in its post. Filmed footage with no generated work was already out of scope there (since 2026-11-30). Three kinds of footage that might look filmed were kept: rendered product films (ARMEO, Trava, the Ferrari interior, listed below), Blender and Houdini renders (the coin laundry, *Square twist*, *Tube Man BSOD*), and the three.js apartment.

## Removed

Each one was handled like the #477 takedowns. The entry was removed from `inspiration-data.ts`, along with its `x-media.json` record and its `reference-facets.json` row. None had a record in `library-scores.json`, an owner pick, or a topic or collection reference. Its `x-post-inbox.json` row is now `rejected`, `decidedBy: owner`, with the reason "filmed footage, not the work's own output (…)". Each also joins `website/content/benchmark.json` as a confirmed design reject, `labelSource: "owner 2026-12-16 (takedown: filmed footage)"`, with the new `filmed` veto expected.

| id | Title | Maker | Why | Frames that show it | Library score |
|---|---|---|---|---|---|
| `x-jamesjeanart-549951` | Hunger Games poster process | James Jean (@JamesJeanArt) | Behind-the-scenes phone footage: a pencil sketch on paper, then an iPad and a laptop screen filmed at an angle; only the last seconds show the finished poster | 0–2 (paper with hand, iPad with pencil, laptop screen) | 37/45 |
| `x-posterlad-339220` | Lenticular gradient poster | posterlad (@posterlad) | The maker filmed in his room holding up and tilting the printed poster | all four | 35/45 |
| `x-touhubook-733613` | Lenticular illustrated card with a figure that moves on tilt | 津村根央 (@touhubook) | Handheld phone video of the card tilted in front of a houseplant | all four | 28/45 |
| `x-yone_ru-314726` | Blue cat zine | よね (@yone_ru) | Hands flipping the printed zine on a desk | all four | 36/45 |
| `x-aosorayuri24-130101` | 天使たちの白い箱庭 | れい亜 (@aosorayuri24) | Hands flipping the printed artbook, handheld. Batch 8 added it as the same kind of entry #477 kept, but that was an agent call, not an owner one | all four | 40/45 |

`posterlad` and `JamesJeanArt` are on the X author list. Their handles are not skipped, because their other posts can be finished work. The rule now catches filmed posts at screening instead.

## Unsure: decided by the owner on 2026-12-17

| id | Title | What the footage is | Recommendation |
|---|---|---|---|
| `x-jakubantalik-087424` | Magnetic UI | A phone filmed on a desk while a hand moves a magnet over it | **Remove.** It meets today's rule exactly (a phone filmed with a hand in view). The owner kept it on 2026-12-12 (#477) because the magnet can only be shown on camera |
| `x-meylin_room-214540` | Meylin Land freestyle collage ZINE | Hands flipping spiral-bound zines | **Remove.** Same kind of footage as the yone_ru and aosorayuri24 flip-throughs removed above; the owner kept it on 2026-12-12 |
| `x-freshnfits-235004` | Fresh 'n Fits physical fan zine flip-through | Handheld magazine flip-through on a table | **Remove**, for the same reason; the owner kept it on 2026-12-12 |
| `x-____foxy____-366332` | Amaou strawberry box with retro bunny mascot | A hand holds the box up in a strawberry greenhouse | **Remove.** The owner accepted it on 2026-12-11 (batch 7) knowing it was a 7-second phone video plus two pictures. A still of the box would be fine as an image post |
| `x-okaphotoart-530729` | 洗濯バサミ漢字「嵐」 | A steady camera on a real clothespin kanji swinging in the wind; the physical piece is the work and the footage is clean | **Remove**, for consistency: camera footage of a physical object. Keep it if the owner sees it as the work's own output |
| `x-mike_matas-205700` | Electric Ferrari interior by LoveFrom | A polished product film of knobs, gauges and seats, most likely CG or studio product cinematography | **Keep.** Not obviously filmed; it reads as a rendered product film |
| `x-daijimachine-924233` | BayCurrent office Monolith and Infoboard | A walkthrough of an LED column in an office lobby, clean and probably rendered or composited | **Keep.** The content on the column is the work, and the footage is not handheld |

On 2026-12-17 the owner took every recommendation above:

- **Removed:** `x-jakubantalik-087424`, `x-meylin_room-214540`, `x-freshnfits-235004`, `x-____foxy____-366332` and `x-okaphotoart-530729`, the same way as the first five.
  - Inbox rows are `rejected`, with `decidedBy: owner` and the filmed-footage reason. Magnetic UI had no inbox row, so its `library-scores.json` record moved into a new rejected row, as in #477.
  - Each is a confirmed design reject in the benchmark, `labelSource: "owner 2026-12-17 (takedown: filmed footage)"`, with the `filmed` veto expected.
  - This reverses the owner's 2026-12-12 keeps (Magnetic UI and the two zines) and the 2026-12-11 accept of the strawberry box. The zine flip-throughs are now treated alike.
- **Kept:** `x-mike_matas-205700` and `x-daijimachine-924233`.
  - The Ferrari interior was already a confirmed owner accept in the benchmark (2026-12-03, UI details batch).
  - The BayCurrent walkthrough is now one too, `labelSource: "owner 2026-12-17 (filmed-video audit: kept)"`.

The benchmark is now 303 items: design 167, product UI 54, video 82.

## Stopping new ones

`website/scripts/screening-rubric.mjs` has a new `filmed` veto (`FILMED`). It applies to the design family only: the design rubric and the product UI rubric. It reaches every screening prompt that builds a design or product rubric with `rubricBlock`:

- the hand-curated design and motion batches, which screen X posts with `claude -p` on the design rubric (batches 8–10). Every design-side X video removed here came in through this route or an earlier one like it;
- the site, gallery and portfolio-post screening in `threads-publish.mjs`;
- the benchmark runs (`benchmark.mjs`).

The weekly X publisher (`x-publish.mjs`) screens on the video rubric for the AI-only Videos tab, so the veto does not apply there by design (see below).

**The veto covers:**

- a phone or camera pointed at a screen;
- hands holding, tilting or flipping a printed piece;
- the maker or other real people filmed with the work;
- camera footage of an object, installation, event or room;
- behind-the-scenes and vlog clips.

**The veto names what it does not cover:**

- screen recordings;
- rendered or exported motion;
- 3D renders and product shots on a seamless background;
- generated video, even when it looks filmed;
- WebGL and creative coding;
- animation;
- still images;
- a rendered piece with a short filmed insert, which is scored instead.

It is not a video-rubric veto, for two reasons. The Videos tab collects AI VFX composited over the maker's own footage (`x-publish.mjs`). Filmed footage with no generated work is already rejected there as out of scope.

The posterlad poster is the veto's calibration example in `CALIBRATION.design`. Its benchmark item carries `calibration: true`. `screening-rubric.test.mjs` checks the following:

- the veto is design-only;
- it appears in the design and product prompts and not in the video prompt;
- its text names both what it covers and what it does not;
- it parses to a rejection on product, and is refused on video.

`benchmark.test.mjs` pins the ten filmed-footage labels and the two keeps. The set is now 303 items: design 167, product UI 54, video 82.

The four phone recordings taken down on 2026-12-12 keep no expected veto in the benchmark. They were labelled before this veto existed.
