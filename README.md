# AI in Space

Every visit to `/` generates a complete AI in Space landing page. The design and message can change independently. A shared link reproduces an edition. The original atlas and its saved links remain available separately.

## Local development

```bash
npm install
npm run dev
```

Production checks:

```bash
npm run check
npm run audit:editions
npm run build
```

## Routes

- `/` — a fresh procedural site on every load
- `#/mix/68` — an assembly drawing in the current 40-family generator
- `#/mix/68/67890` — the same visual seed with a separate copy seed
- `#/mix/54/lab` — drive the rover on page two
- `#/mix/54/call` — choose a route on page three
- `#/mix/54/call/a` and `#/mix/54/call/b` — the two possible crew replies
- `#/next/54` — a saved edition from the 13-family generator
- `#/next/54/67890` — the same visual seed with a separate copy seed
- `#/s/18` — a reproducible edition using the original ten compositions
- `#/s/18/67890` — the same visual seed with a separate copy seed
- `#/gallery` — archived previews of 22 curated and 50 seeded landing pages
- `#/v/orbital-zero` — a stable link to one design
- `#/g/12345` — an archived generated design
- `#/g/12345/67890` — the same visual seed with a separate copy seed
- `#/c/orbital-zero/67890` — curated design with remixed copy
- `#/mix` — backwards-compatible unseeded generation route

Hash routes keep every view compatible with GitHub Pages without server-side rewrites.

## GitHub Pages deployment

The workflow in `.github/workflows/deploy-pages.yml` checks and builds every push to `main`, then deploys `dist` through GitHub Pages.

1. Push this repository to GitHub.
2. In **Settings → Pages → Build and deployment**, select **GitHub Actions**.
3. Push to `main` or run **Deploy to GitHub Pages** manually from the Actions tab.

The Vite base is relative, so the build works both at `username.github.io/repository/` and on a custom domain.

## Custom domain

The production site is `https://ai-in.space`.

DNS for `ai-in.space` is on Cloudflare. A small edge Worker (`cloudflare/edge-proxy`) owns the apex and `www` custom domains and proxies traffic to the Cloudflare Pages project `ai-in-space` (`https://ai-in-space.pages.dev`).

After moving nameservers to Cloudflare, the zone had no A/CNAME records, so the hostname stopped resolving. The Worker custom domains recreate those records.

To refresh the live site from this machine:

```bash
npm run build
wrangler pages deploy dist --project-name ai-in-space
```

For CI deploys to Cloudflare Pages, add a repo secret `CLOUDFLARE_API_TOKEN` with Account → Cloudflare Pages → Edit permission. GitHub Pages continues to publish from the same workflow as a secondary target.

## Design system

The homepage draws from **40 interactive families**. `src/lib/visits.ts` shuffles all 40 for each round. It spaces out similar compositions and checks the last 32 visits across round boundaries. Consecutive rolls avoid the same framing, header treatment and base color. The picker also checks the last two experiments, four source layouts, 20 photographs and 40 messages. It keeps the upcoming order and recent visits in local storage. With storage disabled, the order lasts for the current document. A shared link or browser history entry always opens the requested edition. Its family counts as seen for this round, even if it was the first page opened. Reopening the same link does not use up another family.

Each family has two variants, three palettes and three experiment formats chosen from seven. This gives 720 combinations before individual photographs, messages and procedural details. Returning families switch variant, palette and format. Every edition has three linked pages in one continuous scroll. The final scene rotates between panoramic, editorial and cinematic layouts.

The homepage uses `src/lib/worlds/Expedition.svelte`. Each scene receives a reproducible plan from `worlds/plan.ts`, with its own component, interaction and layout. Independent hash streams choose the scene, variant, palette, geometry and sound. `designs.ts` supplies the photograph, topic, copy and instrument mix. `direction.ts` provides the image focal points and maintains the archived layouts used by `Landing.svelte`.

| Example | Interaction |
| --- | --- |
| `#/mix/44` | Vinyl · Play a record and switch tracks |
| `#/mix/25` | Trail · Trace a route through the research |
| `#/mix/128` | Bloom · Adjust the phase of a geometric drawing |
| `#/mix/118` | Zine · Lift the sticker to enter the lab |
| `#/mix/100` | Sundial · Slide through day and night |
| `#/mix/12` | Folds · Open the spines of a folding book |
| `#/mix/56` | Pixel · Adjust a one-bit print |
| `#/mix/141` | Forms · Recompose graphic tiles |
| `#/mix/7` | Console · Operate a portable receiver |
| `#/mix/126` | Orrery · Advance a model planetary system |
| `#/mix/69` | Flight · Drag the tethered astronaut |
| `#/mix/17` | Pulse · Shape the landscape with a song |
| `#/mix/5` | Lens · Move a magnifying lens |
| `#/mix/102` | Postcard · Open an orbital letter |
| `#/mix/19` | Gazette · Cycle through newspaper briefs |
| `#/mix/137` | Boarding · Punch a boarding pass |
| `#/mix/68` | Blueprint · Separate the parts of a satellite |
| `#/mix/66` | Instant · Turn over instant prints |
| `#/mix/54` | Cinema · Scrub a film frame |
| `#/mix/38` | Cover · Read the cover abstract |
| `#/mix/80` | Blinds · Align a shuttered photograph |
| `#/mix/63` | Broadcast · Switch to a TV test pattern |
| `#/mix/13` | Metro · Select a transit stop |
| `#/mix/413` | Prism · Turn a kaleidoscope |
| `#/mix/6` | Cube · Rotate a research cube |
| `#/mix/97` | Meridian · Switch time zones |
| `#/mix/92` | Mobile · Rebalance a hanging sculpture |
| `#/mix/28` | Mosaic · Reassemble a mosaic |
| `#/mix/170` | Shell · Enter read, info, play or scan |
| `#/mix/32` | Rover · Drive a rover to three sampling sites |
| `#/mix/62` | Ascii · Set the ASCII column count |
| `#/mix/132` | Cells · Select and focus a microscope sample |
| `#/mix/65` | Loom · Change thread tension |
| `#/mix/50` | Tape · Play a cassette |
| `#/mix/8` | Flag · Set wind speed |
| `#/mix/39` | Fan · Open a folded fan |
| `#/mix/426` | Stars · Select a star |
| `#/mix/36` | Dossier · Switch file tabs |
| `#/mix/75` | Knot · Rotate a projected torus knot |
| `#/mix/67` | Summit · Pan across mountains |

The opening action leads to page two, one of eight interactive experiments. The topic of the message determines the experiment and the visual seed controls the presentation. Try driving a rover through loose sand at `#/mix/54`, sharing records between stations at `#/mix/6`, or aligning radio signals at `#/mix/69`. The other experiments cover imaging, resource budgets, recovery after a restart, eclipses and polarization. These are illustrative models. Notes sit beside the controls, below them or inside **Field notes**.

**Make the call** leads to page three. Each of the 16 research topics has a fictional scenario, two decisions and a different crew reply for each. **Save mission patch** downloads a locally generated SVG. **Choose again** lets you explore the other outcome.

The experiment, decision and reply have individual hash links. Share on the relevant page to copy its link. Moving between pages of the same edition keeps the experiment state and does not consume a new family in the visit history. Reloading resets the controls but restores a linked outcome.

Reduced motion disables the animated scene transitions and continuous motion.

**New site** or Space rolls a fresh edition and returns to the unseeded root. Browser Back and Forward restore previous rolls within the tab. Reloading the unseeded root still starts fresh. The menu beside **New site** includes language, sound, the current experiment, telemetry, **New message**, **Share** and the demo signup. The demo stores and sends nothing.

Shared links record visual and message seeds, language, and telemetry settings in the optional `?fx=shape,distortion,speed` suffix inside the hash. Local interactions such as the open chapter and playback position start from their defaults. In the telemetry panel, cycle through shapes to reach the image scan. WebGL 2 renders the field with a static fallback.

## Orbital Radio

Tap the record at `#/s/18`, use a waveform button, or open **Music** from the site menu. Tap the track title to switch songs or adjust volume. The seed cues the first track. Playback starts on demand and continues across **New site** and **New message** until you close the player or reload the document.

The five instrumental tracks are original stereo synth arrangements. Vite serves the rendered MP3s from `src/lib/tracks` on demand. Their JSON files carry the durations, tempos and loudness profiles for the vinyl display. The Pulse scene also loads the playing track’s small `.bin` file of paired bass and treble levels at 30 frames per second. It samples those levels at the media playback position. Normal development and builds need no audio dependencies.

To edit the music, change the arrangements in `scripts/music/scores.py` or the instruments in `scripts/music/synth.py`. Re-render all tracks from the repo root with Python 3.9+ in a separate environment. Pass a zero-based index to render one song.

```bash
python3 -m venv /tmp/orbital-radio
/tmp/orbital-radio/bin/python -m pip install -r scripts/music/requirements.txt
/tmp/orbital-radio/bin/python scripts/music/render.py
```

## Writing an edition

The generator uses 224 English and Russian headline pairs. Each pair shares a stable `messageId` and a `topic` in `src/lib/content/slogans.en.json` and `src/lib/content/manifests.ru.json`. Both languages follow that topic into the matching three-part brief in `research.json`. Use the `subjects` map in `designs.ts` for headlines that need a specific scene.

Run `npm run audit:slogans` to check distinct headlines, paired translations and compact coverage across all 16 topics. Run `npm run audit:editions` to check seed reproducibility, composition diversity, copy independence and visit history.
