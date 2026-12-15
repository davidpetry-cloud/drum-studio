# Bookmark: where Drum Studio stands

**Saved:** 2026-12-15, night (Phrase builder removed, Space from anywhere, ivory and clay light theme live; nothing open) · **Owner:** David Petry
**To resume:** open a new Claude Code session on this repo and say
*"Read docs/BOOKMARK.md, then continue."*

---

## Live

| What | Where |
|---|---|
| App | https://davidpetry-cloud.github.io/drum-studio/ (Metronome) · `/tuning.html` (Drum Tuning) |
| This repo | https://github.com/davidpetry-cloud/drum-studio |
| Website (links to the app from its Exercises page) | https://david-petry-site.davidpetry.workers.dev/drum-exercises (Cloudflare; the old Netlify address forwards), repo `davidpetry-cloud/david-petry-site` |

## Built so far

- **Metronome:** 20–300 BPM, classic metronome-mark steps, tap tempo, any time signature with odd-meter groupings, dotted-quarter
  counting, subdivisions to 32nds with swing, per-beat accent/normal/ghost/mute, saved tempos plus
  tempo sweet spots (27 sourced styles), speed and gap trainers, count-in (off/1/2 bars), subdivision ticks in the beat
  grid, Italian tempo word with its English meaning and BPM range, **Sound & Feel:** 21 synthesised sounds in five families (classic clicks, hand percussion, drum kit, bells and pitched, electronic), a separate subdivision sound, accent strength, tone, pitch and length, an ear-comfort filter (on by default; switch it off for bright sounds), "Hear it" and "Reset feel"; beat light,
  vibration (Android), screen wake lock, keyboard shortcuts.
- **Drum Tuning:** guide by drum, size, depth, shell, heads and head relationship, with cited
  starting ranges; microphone tuner with numbered lug slots (lug count per drum, tap a lug to
  re-read it, the one to adjust selected automatically); tom planner with same, per-gap
  or free spacing. Sections switch with four large icon buttons (Tuner, Your Drum, Planner,
  How to Tune): 16px semibold Outfit, 52px tall, the selected one filled amber, 2×2 on phones.
- **Everywhere:** installable and offline, light/dark themes, title-case headings, "by David Petry"
  byline, WCAG 2.2 AA (0 axe violations). Each page looks the same on every visit (PR #14 fixed
  the Metronome jumping about 115px on phones after a trip to Tuning). Offline cache: `ds-v23` (bump `VERSION` in `sw.js` every patch).

## Decisions made (and why)

| Decision | Reason |
|---|---|
| Separate repo, two pages | Keep the portfolio site lean; each page focused |
| Dart compiled to JS, output committed | Consistent with the site's metronome; no server build |
| **GitHub Pages** via `.github/workflows/pages.yml` | Free with no deploy limits (Netlify credits are limited). Settings → Pages → Source must stay **GitHub Actions** |
| Public repo | Required for free GitHub Pages |
| **Licensing:** code PolyForm Noncommercial 1.0.0, content CC BY-NC 4.0 | Noncommercial collaboration welcome with credit (`Required Notice:` line); commercial use needs permission. States AI assistance honestly; app name not claimed as copyright |
| Website: code PolyForm NC, content all rights reserved | Code open to collaborate; PDFs, prompt book, art, photos and music stay protected |
| Cowbell removed | David's call |
| Intro always shows on phones (audit #4 revised) | Hiding it after the first visit made pages jump between visits. Consistency beats saving a few lines; the quick bar keeps Start on the first screen |
| Security by default (both repos' `CLAUDE.md`) | Every future change: least privilege, strict CSP (`script-src 'self'`, `connect-src 'none'`), device access only after a real tap, Dependabot keeps dependencies patched. The website's inline scripts and Suno toolkit loader were fixed to match |
| Microphone hardening (see `SECURITY.md`) | Real taps only, refused inside other sites' frames, auto-off (2 min idle, hidden page, other tab), minimal request, and `connect-src 'none'` so nothing can leave the page. Hiding code isn't real security; these are |

## Publishing fix (2026-11-23, PR #23)

Four publishes (#17, #18, #21, #22) failed at `deploy-pages` with "No artifacts named github-pages
were found": the deploy ran half a second after the upload and GitHub hadn't listed it yet. The
workflow now uses GitHub's standard layout: **check → build (collect + upload) → deploy**, each its
own job. First run after the fix passed all three. The live app was never affected (only docs had
changed).

## How to change things

1. `sh dart/build.sh` (needs the Dart SDK 3.9+): analyze, checks, compile into `js/`.
2. Commit the compiled `js/` along with the source; open a pull request.
3. Merging to `main` publishes automatically in about a minute (watch the **Actions** tab).
4. New top-level files: add them to the workflow's copy step and to `FILES` in `sw.js` (bump `VERSION`).

## Latest on the website

- 2026-11-23 (david-petry-site PR #28): added **Audio Engineer & Producer** to the homepage intro,
  the homepage search data (job title and skills), and the Music page (tab title, and the
  section once called "Music Engineering"). It describes work the site already documents, not a
  job title. Suggested: use the same title on LinkedIn.
- 2026-11-23 (david-petry-site PR #29): homepage now leads with audio, not AI consulting.
  Hero: "Ears on the mix. Hands on the build." / "Audio Engineer, Music Producer and Live Sound
  Engineer. Drummer, Percussionist and Composer." (Now, PR #30: three lines separated by "|",
  no commas, "and" or periods: "Audio Engineer | Music Producer / Live Sound Engineer | Drummer /
  Percussionist | Composer".) About: "Many rooms, one good ear". Tab title
  "David Petry — Audio Engineer & Drummer"; og-card.jpg redrawn.
- **Facts to keep straight:** live sound since **June 2026**; working alongside professional
  producers and engineers as a drummer since **1999**. Most current work is audio engineering
  and live sound. David wants the copy **simple: state roles, no years, don't over-explain**.
- The website is on Cloudflare Workers (free; every merge to `main` goes live). Its old Netlify address forwards to it, so website merges no longer need batching for credits.

## Start here next time (2026-12-15, later)

Everything is merged and published to GitHub Pages (cache `ds-v23`); no pull requests are open.

**Done at night (#58):**
- **Phrase builder removed** from the Lab (below).
- **Metronome keys:** Space starts and stops from anywhere on the Metronome page, except while typing in a
  menu or box or on a tick box (Space ticks it); buttons still press with Enter; holding Space doesn't
  flutter; Esc stops. The Lab's Space is unchanged (only when no button has focus), so it doesn't start
  the Lab metronome while you work in the Harmonic stack.
- **Light theme** on all three pages now matches the Lydian Chromatic Explorer: ivory page (`#faf9f5`),
  white cards, near-black text and a deep clay accent `#8f4129` (one shade deeper than Lydian's
  `#9e4a30` so it keeps 5:1 on the darkest band). Panels and cards have firmer edges (`--edge-panel`
  in `css/studio.css`, `--pedge` in `css/lab.css`). Dark theme unchanged.

**Phrase builder removed (cache `ds-v23`):** David asked to do away with it for now; the Metronome's
beat levels are enough for phrasing. It can come back from git history (last in `b81e7d8`). Its stroke
table in `dart/lib/kits.dart` stays, unused by the page. Save MIDI stays on the Polyrhythm lab and the
Harmonic stack.

**Done in the evening (#53 to #56):**
- **Stack count-in (#54):** off, 2 or 4 beats (default 4), or one full cycle.
- **Stack sound (#55, #56):** every layer folded into one calm octave (A2 to A3, 110 to 220 Hz),
  keeping its note name. David then asked for no legato sounds, so the Sound menu is six short,
  struck, tuned sounds: hand drum (default), tuned tom, tabla-style, woodblock, soft hi-hat and
  marimba, each gone within 0.07 to 0.18 s with little energy above 1 kHz.
- **Save MIDI (#56):** in the Polyrhythm lab, Harmonic stack and Phrase builder (drums on General
  MIDI channel 10; one channel per stack layer, with pitch bend for cents). `docs/recording-samples.md`
  explains how David can record his own sounds.

**Done later on 2026-12-15:**
- **Destination tabs (#47):** bigger Metronome, Tuning and Lab tabs with icons and a one-line
  invitation on wide screens.
- **Phrase builder, faster painting (#48):** instrument chips, drag across cells to paint, "Paint it
  on" (every e, &, a or beat), Undo. Polyrhythm blocks now say what they are (2 quarters : 3
  quarter-note triplets...), plus **4:3h / 3h:4** (4 quarters : 3 half-note triplets).
- **3:2d / 2d:3 (#49):** 3 quarters : 2 dotted quarters; the 2:3 family is grouped first.
- **Polyrhythm notation (#50):** the chain drawn in notes under the dots (triplet brackets, dots, a
  bar line at each block's 1, room kept after every bar line), lit in time while it plays.
- **Harmonic stack (#51, #52):** its own Lab section (David's choice). 2 to 6 layers of **1 to 21**
  notes that start together; each sounds harmonic n of a low A (55 Hz), so 9:6:4:8 is B, E, A, A.
  Drag rows by the grip (↑/↓ buttons and arrow keys too), tap or drag number chips to add, Mute
  (stays drawn, faded and labelled), Beat (the layer the tempo counts on), High on top / Low on
  top (the notation slopes down or up). Each layer is drawn in notes with tuplet brackets (9:8,
  6:4, 3). Stack code like `9:6m:4:8b`. Harmonics between the piano's keys show cents from
  Wikipedia's Harmonic series table, moved to A (7 G −31, 11 D♯ −49, 13 F +41, 17 A♯ +5,
  19 C −2, 21 D −29). Very dense stacks refuse to play at fast tempos and say to slow down.
- **Security (#52):** all three pages start from `default-src 'none'` and `base-uri 'none'`;
  `dart/test/checks.dart` now fails the publish if any page loses a policy protection or gains
  inline scripts, styles or handlers.
- **README, search descriptions and app description** refreshed (#52).

**MIDI export (cache `ds-v21`):** Save MIDI in the Polyrhythm lab, Harmonic stack and Phrase
builder. GarageBand's own sounds can't be shipped in the app (its licence forbids repackaging them
as samples), but they can play these files. Next: David records his own samples; see
`docs/recording-samples.md`.

**For David:**
- Add GitHub topics (gear next to About; Claude can't set them): drums, metronome, drum-tuning,
  polyrhythm, music-theory, harmonic-series, music-practice, accessibility, pwa, offline-first, dart.
- Listen to the new struck stack sounds on the phone and through the PA, and say if any is still
  too long or harsh.
- Look at the new ivory and clay light theme (sun/moon button) on the phone and in daylight.
- Decide on real recordings: the free CC0 VCSL library (congas, bongos, cajón, woodblocks,
  shakers, marimba; no tabla) or David's own recordings, then a sample player can replace the
  synthesised sounds. GarageBand sounds can't be shipped (licence).

**Ideas for next time (none started):**
- A sample player for real recorded sounds (VCSL or David's own), for the stack and the Lab kits.
- Subdivision ticks for the Harmonic stack.
- Save or share stacks and phrases as links (would need a privacy check: nothing is stored today).
- Move the Lab's hand-written script into Dart so the automated checks cover it.

**Earlier on 2026-12-15:**

**Done 2026-12-15 (PR #45):**
- **Lab, Phrase builder instrument brush** (David chose this look from two mockups): *Tap a cell to*
  switches between Change level and Paint instrument; *Instrument to paint* plus *Hear it*; each cell
  shows its count and a short instrument name (Sl, Na, Rim…); *Clear instruments*. Every cell starts on
  the kit sound, so older phrases sound the same; painting a rest makes it a normal hit.
- **17 strokes**, a fixed table in `dart/lib/kits.dart` (`strokes`, `strokeLayers`), played by
  `KitPlayer.stroke` and exported as `dsKits.strokes` / `dsKits.stroke`: conga open, slap, bass, heel,
  tip; tabla Na, Ge, Dha, Ka; kick, rim, closed, open and pedal hat; woodblock, cowbell, shaker. Names
  from Wikipedia's Conga and Tabla articles. Rendered offline, every stroke stays under 0.2% of its
  energy in 2–5 kHz.
- **Phrase code:** an optional stroke letter after a level (`As` = accented slap); old codes still load.
  New **Tumbao (congas)** template from the Conga article (citing Mauleón 1993). Cache `ds-v11`.
- Accessibility and security reviews passed (no findings; labels raised to 11px).
- **For David:** delete four merged branches on GitHub's branches page (`lab-felt-metronome`,
  `lab-nav-link`, `claude/no-sensitive-info`, `claude/security-standard`); sessions can't delete branches.

**Done 2026-12-11 to 14 (PRs #41–#43):**
- **#41, #42:** this bookmark brought up to date; security-settings status now lives on David's checklist
  page, not here (the no-sensitive-information rule).
- **#43 Lab:** the Polyrhythm lab opens on **3:4 + 2:3** (5 against 7), the same as the first template;
  the "8 vs 11" template is unchanged. Cache `ds-v10`.
- Live check (11 Dec): Metronome, Tuning and Lab load with no errors; 21 sounds on the Metronome, 18 kits
  in the Lab. The session environment now allows `davidpetry-cloud.github.io`, so sessions can check the
  live app.

**Done 2026-12-09 to 11 (PRs #37–#40):**
- **#37:** this bookmark.
- **#38, #39:** the Security Standard (Layer 1 for every project, Layer 2 for websites) and the "No sensitive
  information" rule, in `CLAUDE.md` and `SECURITY.md`.
- **#40 Sound & Feel:** 21 synthesised kits shared by the Metronome and the Lab (the Lab offers 18; it leaves
  out the three classic clicks), in `dart/lib/kits.dart` with the browser part in `dart/web/sound.dart` and
  `dart/web/kits_js.dart`, compiled to `js/kits.js` for the Lab. Each kit plays a distinct sound per role
  (accent, normal, ghost, subdivision, count-in, polyrhythm voices). Feel controls: subdivision sound,
  accent strength, tone, pitch, length. Comfort filter on by default (the Metronome can switch it off; the
  Lab keeps it on). Saved tempos remember their sound and feel (validated on load). Cache `ds-v9`.
  Reviews: security-review found nothing; accessibility-review found sliders reading raw numbers, fixed
  with `aria-valuetext`.

**Done 2026-12-09 earlier (PRs #32–#36):**
- **#32:** model-choice note in `CLAUDE.md` (suggest Haiku / Sonnet / Opus and effort per task).
- **#33 Lab:** tempo row (−, BPM, +, Tap) and "Subdivide the quarters" menu next to the polyrhythm
  chain; ticks skip where a pattern note sounds, so nothing flams.
- **#34 Lab:** **Phrase builder** (1–4 bars, 2–9 beats, quarters to 16ths; each cell Accent / Normal /
  Ghost / Mute; chips mute a part of every beat such as the e and a; templates incl. tresillo and son
  and rumba clave from Wikipedia's Clave article; a copyable phrase code, nothing saved). **Sound kit**
  menu: Soft tones, Woodblock, Congas, Congas + shaker, Tabla, Claves (soft), Cowbell (soft), all
  synthesised (no samples), each kept under 0.3% energy in 2–5 kHz. **Larger Polyrhythm lab** from
  1100px wide. Installed-app security note in `CLAUDE.md` and `SECURITY.md`.
- **#34/#35 Metronome:** Starting Points replaced by **Tempo sweet spots** (`dart/lib/presets.dart`,
  `sweetSpots()`, covered by `dart/test/checks.dart`): 27 styles in four folding groups, each with a
  usual range, a starting tempo and a cited source (Wikipedia, Ableton, Drumeo).
- **#36 Lab:** no sideways scroll at 400% zoom (tab-order list columns now shrink); menu names in
  that list no longer include their options.
- Reviews: accessibility-review and security-review run on #34; findings fixed; no vulnerabilities.

**Open ideas (ask David which):**
1. **Unsourced sweet spots:** rock, pop, ballads, contemporary R&B, bossa nova, reggae, ska, cumbia,
   songo, cha-cha-chá and reggaeton have no stated tempo in any source reached. The page names them.
   Add them only from a source David trusts (a book or teaching reference). The session's environment
   now allows learningmusic.ableton.com, www.drumeo.com and www.musicradar.com.
2. **Instrument brush follow-ups:** more sourced groove templates (only where a source gives the strokes),
   or painting a whole part (every e, &, a) at once.
3. **Tabla Tin, Dhin and Ta strokes**, then a sourced Teentaal theka template.
4. **Listening test:** try the 21 kits on a phone and through a PA. They are synthesised approximations,
   so treat them as starting points; the three classic clicks never pass through the comfort filter.
5. **Lab into Dart:** the Lab is still hand-written `js/lab.js`, outside the Dart checks. If it becomes
   permanent, move its logic into `dart/lib/` with checks (Opus, high effort).

Branch note: after each squash-merge, restart `claude/youthful-dijkstra-o3jxk2` from `origin/main`.
If the push is rejected, check `git diff --name-only origin/main FETCH_HEAD` is empty, then
`git merge -s ours FETCH_HEAD` and push (force-push is blocked). Dart SDK: `/opt/dart-sdk/bin`.

## Earlier start-here (2026-12-07)

**David's request (done 2026-12-09 via the Phrase builder and Sound kits):** add the ability to mute and change each note's output: rest, accent,
normal (non-accent), ghost notes, etc.

Already there, so begin by agreeing what's new: per-BEAT levels exist on the Metronome
(`Level` enum in `dart/lib/rhythm.dart`: accent / normal / ghost / mute, tap a beat to cycle) and
on the Lab (`LV` in `js/lab.js`: a / n / g / m). Likely meanings to offer David:
1. the same levels on each **subdivision** note, not just each beat;
2. a **rest** distinct from mute (silent and shown as a rest in the grid);
3. a quick **mute** for the whole click or a voice;
4. choosing the **sound** each level makes.
Ask which, then list the change concisely and confirm before building. Decide whether it goes in
the Metronome (Dart, with checks), the Lab (hand-written JS prototype), or both.

**Lab page (added by a Claude Duet session, #28 #29; polished here in #30):** a metronome you can
hear, see and feel, plus polyrhythm templates. Now has the same top bar as Metronome and Tuning,
theme carries over, beat readout keeps "BEAT 2 OF 4" together. Offline cache `ds-v5`. Its code is
hand-written JS (`js/lab.js`), unlike the Dart pages; if it replaces the main metronome, move its
logic into Dart with checks.

## Earlier start-here list (2026-12-04)

Everything is merged, published and live; nothing is waiting on Claude. Pick one:
1. **Website: "Live Sound Engineer · 2026–present"** in the Experience section (Claude's pick).
   Ask David two things first: where he runs sound (venue, company or freelance) and one or two
   things he handles (console, band size, monitors, front of house). Batch any other site
   tweaks into the same merge (each Netlify deploy costs 15 credits).
2. **Second UX audit of Drum Studio**, using the real-iPhone results below.
3. **Practice exercises** for the website's Exercises page, linking into Drum Studio (ask who
   they're for).

**Website update 2026-12-06 (david-petry-site PR #31):** the homepage Projects section now has
nine cards: the five governance projects plus Drum Studio, Lydian Chromatic Explorer, Two
Forecasts One Sky and IceCube Neutrino Data (wording from each README; IceCube card notes it isn't
affiliated with the IceCube Collaboration). One grid so rows fill evenly. Not added, by David's
choice: attestation-api, live-sound-eq-mixwizard-wz3, the private ai-literacy-module-private.
Other repos are public, so reading them needs no access: clone through the session's git proxy
(`add_repo` reports "read available").

Optional for David: confirm on the iPhone that holding + now repeats. Parked: tuner "fundamental mode", Phase 3 play-along.

Tooling note: the built-in GitHub tools were retired on 2026-12-04. Use `gh api` (REST) for
GitHub: e.g. `gh api -X POST repos/OWNER/REPO/pulls -f title=… -f head=… -f base=main -F draft=true`,
`gh api -X PUT repos/OWNER/REPO/pulls/N/merge -f merge_method=squash`, and
`gh api repos/OWNER/REPO/pulls/N/ccr/ready_for_review` to un-draft. Publishing runs are at
`repos/OWNER/REPO/actions/runs?per_page=1`.

## Checklists: finished (2026-11-24)

**Real iPhone test** (David's results): silent switch, timing at 60/120/200 BPM and locking the
phone all fine. Two real problems:
- **Holding + / − didn't repeat on iPhone.** Fixed in PR #24 (tempo buttons claim the touch:
  `touchstart` preventDefault + `touch-action: none`; cache `ds-v3`). Live; David to confirm on
  the phone.
- **Tuner didn't match another tuner app.** Tuner maths tested accurate to within 1.6 cents
  (65–400 Hz, drum-like overtones) on a simulated iPhone at 48 kHz. Most likely the apps read
  different overtones (Drum Studio reads the loudest peak). David chose to skip readings.
  **Parked idea:** a "fundamental" mode that reads the lowest strong peak instead.
- Vibration unticked because iPhones don't allow it for web apps (expected).

**GitHub security:** David's checklist page tracks the account and repository settings. Claude
can't change them, so flag any that look off rather than writing their state down here.

## Earlier: David's two checklists

A private checklist page (https://claude.ai/artifact/99auR6DqbSdvc5byf2W2LV) holds both:
1. **GitHub security** (11 steps): two-factor sign-in and recovery codes; per repo, Dependabot
   alerts and security updates, secret scanning, push protection, private vulnerability reporting;
   a "Protect main" ruleset (no deletions, no force pushes, pull request required, 0 approvals).
2. **Phone and drum test** (18 steps with expected results): install and offline, silent switch,
   timing at 60/120/200, vibration, tuner lug by lug against another tuner, mic auto-off,
   large text, screen reader, both themes.

**2026-11-23 update:** Claude ran the phone test on a simulated iPhone 13 and Pixel 7. 14 steps
passed and are marked "Simulated: passed" on the page. Only 4 need real hardware: iPhone silent
switch, steady timing at 60/120/200 BPM by ear, locking the phone mid-play, and one lug against
another tuner on a real drum. A full-history secret scan of both repos found nothing.
Lessons for re-running the simulation: the pages' `connect-src 'none'` blocks in-page fetch (use
Playwright's request API); fake leaving the app by setting `document.hidden`; wait for the 0.2 s
theme fade before contrast checks; use real touch events (CDP) for hold-to-repeat.

Its **Copy my results** button makes a summary. When David pastes it into a session: fix what
failed, then run the second UX audit from the real-device notes.

**Optional meanwhile:** practice exercises for the website's Exercises page (easy to hard, each
linking into Drum Studio at the right settings). Ask who it's for, then outline before building.

## Next up (backlog)

1. ~~**UX audit fixes**~~: all 14 items in `docs/ux-ui-audit-2026-11-20.md` are done. A fresh
   audit after real-device testing is a good next check.
2. **Phase 3: play-along grooves.** Brainstormed with the Superpowers plugin on 2026-11-20 (no
   design approved yet, nothing built). Agreed so far:
   - **Why:** practise time and feel against a band-like backing, not learn the grooves.
   - **Forms:** 12-bar blues and 32-bar AABA, any style with either form; generic changes
     (blues in F, AABA in C) so no song copyright; on-screen form map with chorus and bar.
   - **Band moments (option C):** intro, trading (band lays out every other 4 or 8 bars),
     stop-time hits, ending after a set number of choruses. Mute any part, e.g. the drums.
   - **Sound test result:** fully synthesized instruments (walking bass, piano comping, ride)
     sounded **"too cheesy"**, so pure synthesis is ruled out.
   - **Status: parked (David, 2026-11-20).** If it comes back, the remaining path is freely
     licensed recorded instrument samples shipped with the app (offline, ~5–15 MB, licences in
     THIRD-PARTY-NOTICES.md), a new sound test first, then a design doc in
     `docs/superpowers/specs/`, a plan, and the build.
3. **Real-device testing:** iPhone silent switch, Android vibration, tuner on a real drum, installing
   and using offline.
4. **GitHub security settings:** David keeps them current from his checklist page. Review and
   merge Dependabot pull requests when they appear.
5. **Housekeeping:** optional USPTO search for the "Drum Studio" name. (Done: Pages actions
   moved to Node 24 versions by Dependabot, PR #9; About box and app URL set.)

## Plugins worth using

- **Before merging any new screen** (now a rule in both repos' `CLAUDE.md`): run
  `design:accessibility-review` and `security-review`, and fix what they find.
- **Phase 3 design:** `frontend-design`, `design:design-critique`, `design:ux-copy`.
- **Practice content:** AudioPod stems (pull the drums out of a song) and MIDI (your playing into
  notes), for personal practice only; never publish stems of copyrighted songs or put them in the app.
  AudioPod, Develop21 and EasedUP don't connect from cloud sessions; use the desktop app or claude.ai.
- **Lessons and the Exercises page:** education-agent-skills such as `spaced-practice-scheduler`,
  `practice-problem-sequence-designer` and `worked-example-fading-designer`.
- Superpowers (Jesse Vincent) is installed: brainstorm → design → plan → test-first build.
- Being turned off by David: AudioPod and audiorective (neither is part of the plan).
- Skipped: audiorective (a second, npm-based audio engine would duplicate the Dart engine and add
  third-party code); EasedUP (school curricula, not private drum teaching).

## Suggested model and effort

- Feature work (audit fixes, play-along): **Opus 5.5, medium effort**.
- Copy and styling tweaks: **Sonnet 5.5**; tiny text fixes: **Haiku 5.5**.
