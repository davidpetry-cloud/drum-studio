# Security

## How the microphone is protected

The tuner on the Drum Tuning page is the only part of Drum Studio that uses
the microphone. It is built so the microphone can't be opened quietly, kept
open, or used to send sound anywhere.

| Protection | What it means |
|---|---|
| **Your permission, every site** | The browser asks before any site can use the microphone, and you can revoke it at any time in the browser's site settings. Drum Studio can't bypass this. |
| **Only on a real tap** | The tuner starts only from a genuine click or tap on **Start tuner**; clicks faked by scripts are ignored. |
| **Never inside another site** | If another website embeds the tuning page in a frame (a "clickjacking" trick to get people to grant access), the tuner refuses to start. |
| **Secure pages only** | The microphone is used only over https. |
| **Switches itself off** | After 2 minutes without a tap; when you switch apps or tabs, lock the screen, leave the page or leave the Tuner tab. |
| **Least access** | One audio channel, no camera, one request at a time; every track is stopped when the tuner turns off. |
| **Nothing leaves the device** | Sound is measured in memory to find a pitch. It is never recorded, stored or uploaded. Each page's security policy (`connect-src 'none'`) forbids the page from making any network request at all, so even injected code couldn't send audio anywhere. |
| **No third-party code** | Every script comes from this site, and the policy forbids inline and outside scripts (`script-src 'self'`). The app has no analytics, ads or trackers. |

### What we can't control

- The browser and the operating system: keep them up to date.
- A device that's already compromised by malware.
- GitHub Pages can't send some protective HTTP headers (for example
  `frame-ancestors`), so framing is blocked in code instead (see above).

## The Lab page

`lab.html` (a metronome you can hear, see and feel, plus the polyrhythm lab)
uses no microphone and saves nothing. It carries the same security policy as
the other pages (`script-src 'self'`, `connect-src 'none'`). Its limits are
built in and can't be changed from a link or a file:

| Protection | What it means |
|---|---|
| **Safe flash** | Above 3 beats a second only beat 1 fills the screen, keeping under the WCAG 2.3.1 limit for people with photosensitive epilepsy. There is no setting to turn this off. |
| **Hard output limits** | Tempo stays between 20 and 300; buzzes are short and fixed; vibration is off until turned on; sound starts only on Start. Notes closer than 40 ms stop playback instead of blurring. |
| **No injected text** | The page writes only fixed text and numbers. A typed polyrhythm chain is checked against four allowed blocks (2:3, 3:4, 4:3, 3:2), at most 8, and is never written back as markup. |
| **Reads nothing from outside** | No settings come from the address, storage or network. |

## The installed app

Installing Drum Studio to a home screen doesn't change how it's protected.
It runs the same pages with the same security policy, keeps no account and
sends nothing anywhere, so there are no security settings to set. Fixes
reach installed copies through the offline cache: each release bumps the
cache version, and the app swaps to the new files the next time it opens.
To remove everything it stored on a device, uninstall it or clear the
site's data in the browser.

## On hiding the code

The published JavaScript is compiled and minified, but no website can truly
hide its code: the browser has to download it to run it. Drum Studio's
security therefore comes from the protections above, not from secrecy.
The source code in this public repository is licensed for noncommercial use
only (see `LICENSE`).

## Reporting a vulnerability

Spotted something that looks off? Thank you. I'd much rather hear about it quietly first than watch the whole neighbourhood find out.

Please use GitHub's private vulnerability reporting: **[report it here](https://github.com/davidpetry-cloud/drum-studio/security/advisories/new)**. Only I (and GitHub) can see what you send. No email address, no public issue, no fuss.

A good report says what you found, where you found it, and how to make it happen again. Screenshots and rough notes are welcome; it doesn't need to be polished.

### What's in scope

This repository and the published app, including the installed home-screen copy.

Other people's sites, and the services this project runs on (GitHub, Netlify, Cloudflare, npm and the like), are out of scope here; please report those to their owners.

### What to expect

Reports are welcome, and I'll credit you in the fix if you'd like (or keep you anonymous if you'd rather). Mistakes in the content itself, such as a wrong fact or a typo, aren't security problems: an ordinary issue is the right place for those.

If private reporting isn't available to you for any reason, you can reach me through my GitHub profile, https://github.com/davidpetry-cloud, instead.

Thank you for helping keep drummers' microphones safe.
