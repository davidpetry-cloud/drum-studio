# Drum Studio

A drummer's practice app by David Petry: a metronome built for drummers and a
drum tuning guide with a microphone tuner. It installs on a phone like an app
and works offline.

**▶ Open the app: https://davidpetry-cloud.github.io/drum-studio/**

© 2026 David Petry. Built with the help of AI tools (Claude Code).

**Collaboration welcome, with credit, for noncommercial use:** the code is
under the [PolyForm Noncommercial License 1.0.0](LICENSES/PolyForm-Noncommercial-1.0.0.txt)
and the writing, guide text, design and icons under
[CC BY-NC 4.0](LICENSES/CC-BY-NC-4.0.txt). Keep the `Required Notice` line and
credit David Petry; commercial use needs permission. Details in
[`LICENSE`](LICENSE); third-party parts in
[`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md).

## What's in it

**Metronome** (`index.html`)
- 20–300 BPM: type it, slide it, nudge it ±1, jump between the classic metronome
  marks (by 2, 3, 4, 6 or 8 as the tempo rises), tap it, or use the arrow keys
- Any time signature from 1 to 32 beats over 2, 4, 8 or 16, with quick picks
  and groupings for odd meters (7/8 as 2+2+3, 3+2+2 …)
- Compound meters (6/8, 9/8, 12/8) can count the tempo in dotted quarters
- Subdivisions from eighths to 32nds, including quintuplets and septuplets,
  with swing from straight (50%) to a dotted feel (75%)
- Every beat can be an accent, a normal click, a ghost note or a rest. Each
  has its own shape as well as its own colour
- Saved tempos (kept on the device), plus tempo sweet spots: each style's sourced range and a starting tempo
- Speed trainer (raise the tempo every few bars) and gap trainer (muted bars)
- 21 synthesised sounds in five families (classic clicks, hand percussion, drum kit, bells and pitched, electronic), a separate subdivision sound and volume, feel controls (accent strength, tone, pitch, length) and an ear-comfort filter that can be switched off; the Lab shares the same kits, a large beat light, optional
  vibration (Android), keeps the screen awake while playing

**Tuning** (`tuning.html`)
- Your drum: type, size, depth, shell material, batter and resonant heads and
  how they relate, giving a starting pitch range with note names and cited
  notes on what each choice tends to do
- Tuner: reads one pitch per tap, compares lugs and says which to adjust. The
  microphone opens only on request, and audio never leaves the device
- Tom interval planner: spaces toms by a third, fourth or fifth and checks each
  lands in its range
- The step-by-step tuning method and the full source list

**Lab** (`lab.html`)
- A metronome you can hear, see and feel: sound, light and vibration fire from
  one audio clock, every control works by keyboard and screen reader, and a
  safe flash limit keeps full-screen flashes under 3 a second
- Polyrhythm lab: chain 2:3, 3:2, 3:4, 4:3, 4:3h, 3h:4, 3:2d and 2d:3 blocks over steady quarter
  notes, with templates for 5 vs 7, 8 vs 11 and 9 vs 13 and their mirrors.
  Music notation under the dots shows the same chain in notes (triplet brackets,
  dotted notes, a bar line at each block's 1), lit in time while it plays.
  The first number plays on the amber top line, the second on the green line
  Layered mode plays one rhythm against a steady beat (such as 3 against 2)
- Harmonic stack: 2 to 6 layers of 1 to 21 notes that all start together.
  Each layer plays the note of its harmonic of A, folded by octaves into one
  calm range (A2 to A3), so 9:6:4:8 is heard as B, E and A: two perfect
  fifths and an octave, spelling out the 9:8 major tone. Six short, struck,
  synthesised sounds tuned to each layer (hand drum, tuned tom, tabla-style,
  woodblock, soft hi-hat, marimba), each gone in about a tenth of a second. Harmonics between the piano's keys say how far off they are
  (7 is G −31 cents, 11 D♯ −49, 13 F +41, 21 D −29). Drag layers to reorder
  them (or use their arrow buttons or keys), add a layer by tapping or
  dragging a number, mute any layer (it stays in the drawing, faded and
  labelled), choose the beat layer, and sort high or low on top so the
  notation slopes down or up. Each layer is drawn in notes with tuplet
  brackets (9:8, 6:4, 3), and a stack code such as 9:6m:4:8b copies the lot.
  A count-in (off, 2 or 4 beats, or one cycle) clicks before it starts.
  Sources: Wikipedia's Harmonic series (music), Major second, Major chord
  and Tuplet
- Phrase builder: compose 1 to 4 bars cell by cell (accent, normal, ghost or
  rest), mute a part of every beat, and paint an instrument on any cell:
  conga open, slap, bass, heel and tip; tabla Na, Ge, Dha and Ka; kick, rim
  and three hi-hats; woodblock, cowbell and shaker. Pick an instrument with
  one tap, drag across cells to paint several at once, fill a part of every
  beat (such as every &) in one go, and undo the last change. Templates include clave
  and a conga tumbao (sourced from Wikipedia), and a phrase is kept as a short
  copyable code; nothing is saved on the device
- Save MIDI: the Polyrhythm lab, Harmonic stack and Phrase builder each save
  a Standard MIDI File (four times through) to open in GarageBand, Logic or
  any music app, made on the device with nothing uploaded. Drums use the
  General MIDI drum map; each stack layer is its own track, tuned with pitch
  bend so harmonics between the keys stay in tune
- The design notes behind it: senses, focus order, contrast, safety

## How it's built

Static HTML and CSS with no build step on the server. The behaviour is written
in Dart and compiled to JavaScript, and the compiled files in `js/` are
committed, so GitHub Pages just publishes the folder.

| Path | Purpose |
|---|---|
| `index.html`, `tuning.html`, `lab.html` | The three pages |
| `css/studio.css` | The one stylesheet: design tokens (shared with the website's `site.css`), then components |
| `js/theme.js` | Applies light/dark before first paint (hand-written, tiny) |
| `css/lab.css`, `js/lab.js` | The Lab page's own styles and script, hand-written for now while the design is tried out |
| `js/metronome.js`, `js/tuning.js`, `js/kits.js` | **Compiled from Dart; don't edit by hand** (`kits.js` gives the Lab the shared sound kits) |
| `dart/lib/` | Pure Dart: rhythm, presets, pitch maths, tuning data (no browser code, all checked) |
| `dart/web/` | The browser side of each page, plus shared DOM bindings |
| `dart/test/checks.dart` | Checks for everything in `dart/lib/`, plus each page's security policy |
| `sw.js`, `manifest.webmanifest`, `icons/` | Offline support and installing |
| `.github/workflows/pages.yml` | Checks, then publishes the site to GitHub Pages |
| `.github/dependabot.yml` | Weekly pull requests for security fixes and updates to the tools used |
| `SECURITY.md` | How the microphone is protected, and how to report a vulnerability |
| `docs/BOOKMARK.md` | Where the project stands, decisions made, and what's next. Start here when resuming |
| `docs/ux-ui-audit-2026-11-20.md` | UX & UI audit with prioritised fixes |
| `docs/recording-samples.md` | How to record your own sounds for the app |

### Rebuilding after a Dart change

Needs the Dart SDK 3.9 or later (`brew install dart`):

```sh
sh dart/build.sh
```

That runs the analyzer, the checks, and then compiles both pages into `js/`.

### Releasing a change to installed apps

The service worker serves the cached app first and refreshes it in the
background, so returning visitors get updates on their next visit. **Bump
`VERSION` in `sw.js` with every release** so installed copies drop old files;
if you add or remove files, list them in `FILES` too.

### Hosting: GitHub Pages

Published by `.github/workflows/pages.yml` on every push to `main`
(Settings → Pages → Source: **GitHub Actions**). The workflow runs the Dart
analyzer and checks first, and publishes nothing if they fail. It then copies
only the files the app serves into the site, so `dart/` and the docs stay out
of it. The workflow can also be run by hand from the Actions tab.

Live at https://davidpetry-cloud.github.io/drum-studio/. All links are
relative, so the app works in that `/drum-studio/` folder and on a custom
domain alike. **If you add a top-level file or folder the app serves, add it
to the copy step in the workflow** (and to `FILES` in `sw.js`).

### Security

Each page sets a strict Content-Security-Policy in a `<meta>` tag (GitHub
Pages can't send custom headers): `default-src 'none'`, then `'self'` only
for what the page needs; no inline scripts or styles, nothing loaded from
other sites, no `<base>` changes (`base-uri 'none'`) and no network requests
at all (`connect-src 'none'`). `dart/test/checks.dart` fails the publish if a
page loses any of this. Scripts change the look only through CSS custom properties. If
you edit the policy, change it in all three pages. The microphone protections
are described in [`SECURITY.md`](SECURITY.md).

## Tuning data

Pitch ranges and descriptions live in `dart/lib/tuning_data.dart`, each tied
to a source. Sizes no source covered are scaled from the nearest size and
labelled as such on the page. Where sources disagree (for example, which way
the pitch bends when the resonant head is higher), the guide says so. Last
researched 2026-11-19.
