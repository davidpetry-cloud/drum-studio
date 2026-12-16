# Browser checks

What a person sees and touches, checked in a real browser against the files in this repo (served from a local port; nothing is fetched or sent):

- folds start closed, are remembered per device, ignore tampered saved values, and Space on a heading opens them without starting the metronome
- the Lab's Start, Play and Stack bars sit at the top from 1200px and at the bottom below it, in the right Tab order, and follow a window resize
- Space starts and stops the Lab after choosing a beat, but not while typing or on a menu
- buttons, chips and menus are at least 44px tall; the Polyrhythm block buttons use 16px type
- no sideways scrolling at 390px and no console errors on any page

```bash
cd tests/ui && npm ci --ignore-scripts && npm test
```

Needs Google Chrome (set `CHROME_PATH` to use another build, and `CHROME_NO_SANDBOX=1` when running as root). CI runs this on every pull request.

This folder is dev-only: the Pages build copies a fixed list of files, so none of it is published. Its one dependency, `playwright-core` (Apache-2.0), is pinned to an exact version with a lockfile, installed with install scripts off, and kept current by Dependabot.
