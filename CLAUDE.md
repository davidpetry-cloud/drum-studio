# Instructions for working on Drum Studio

- New pages use the design tokens in `css/studio.css` (shared with
  david-petry-site's `site.css`) and add no inline styles: no `<style>`
  blocks and no `style=""` attributes. The Content-Security-Policy (a
  `<meta>` tag at the top of each page; copy it into any new page) forbids
  them; scripts may only set CSS custom properties through the CSSOM.
- Label music and tuning data as starting points, and cite current sources.
  Every material, head and range entry in `dart/lib/tuning_data.dart` names
  its source; sizes no source covers are scaled and say so on the page.

## Working notes

- Behaviour is Dart in `dart/`, compiled to `js/` with `sh dart/build.sh`
  (analyze, checks, compile). Commit the compiled output: the Pages workflow
  (`.github/workflows/pages.yml`) runs the checks but doesn't compile.
- Keep logic that doesn't need the browser in `dart/lib/` and cover it in
  `dart/test/checks.dart`.
- If files are added or removed, update `FILES` and bump `VERSION` in `sw.js`,
  and add new top-level files or folders to the workflow's copy step.
- Accessibility: every state shown by colour also has a shape or text, and
  controls are at least 44px tall. Announce changes through the page's
  `role="status"` region.
- Licensing (see `LICENSE`): code is PolyForm Noncommercial 1.0.0, content
  is CC BY-NC 4.0, both crediting David Petry. Keep the `Required Notice`
  line intact. Don't add third-party code or assets without recording their
  licence in `THIRD-PARTY-NOTICES.md`.

## Model choice

- At the start of each task, say in one line which Claude model and effort
  level fit it best, and why: Haiku (low) for quick one-line jobs, Sonnet
  (medium) for everyday edits, merges and checklist updates, Opus (high)
  for research-heavy writing, new features and security reviews. If the
  current model is heavier or lighter than the task needs, suggest
  switching.

## Security by default

For all code: apply least privilege and defense in depth. Never commit
secrets or personal data. Access to devices (microphone, camera, location,
Bluetooth, USB, IoT) only after a real user action, with clear on-screen
state, automatic shutoff, no network exfiltration, and refusal inside other
sites' frames. Use strict security policies (CSP, no third-party scripts
unless needed and pinned). Test like an attacker before shipping, document
protections in `SECURITY.md`, and keep dependencies patched (Dependabot).
Obscurity is never the protection.

Before merging any new screen, run the accessibility-review and
security-review skills and fix what they find.

In this repo that means: keep `connect-src 'none'` and `script-src 'self'`
in both pages' CSP; keep the tuner's protections (real tap only, no frames,
auto-off, one audio channel) and update `SECURITY.md` if they change; review
and merge Dependabot pull requests promptly.

The installed app (home-screen install) runs the same pages under the same
CSP, so it needs no security settings of its own, and none may weaken a
protection. For every patch or upgrade: bump `VERSION` in `sw.js` so
installed copies drop old files and pick up the fix on their next open;
keep the Lab saving nothing and the tuner asking for the microphone each
time; and if a "Privacy and data" panel is ever added, it may only explain
permissions or clear the app's own data, never switch a protection off.

## Security

This follows David's Security Standard (step 1: documentation only). **Project type: Static web app / installable PWA (GitHub Pages).**

The principle: layered security, stronger than most people think necessary, and invisible to users: no extra steps unless they truly protect someone. Integrity is the point: what people receive must be exactly what was sent (order a TV, get a TV, not an inflatable unicorn pool toy).

This section adds to the "Security by default" section above and never replaces or loosens it. Where the two differ, the stricter rule wins.

### Layer 1: every project

- **Accounts:** passkeys (phishing-resistant) on GitHub and Google; no SMS codes.
- **Repository:** `main` is protected from force-push and deletion (a ruleset); secret scanning and push protection are on; Dependabot is on; private vulnerability reporting is on. David changes these settings; Claude can't, so flag it if one looks off.
- **Process:** every change goes on a branch with a draft pull request. Nothing merges without David's clear yes. Tools and sessions get least-privilege access. Never commit secrets or personal data.
- **Integrity:** what people receive must be exactly what was sent. Pin dependencies with lockfiles, verify downloads against checksums, add no unreviewed third-party code, and keep automated checks so a protection can't silently disappear. No QR codes in printed material; use a short, readable address instead.
- **Privacy:** collect nothing that isn't needed. No tracking or analytics by default. Follow children's-data rules for anything students may use.
- **No sensitive information:** nothing exploitable goes into code, pages, comments, docs, commit messages or pull request text: no personal emails, phone numbers or home addresses; no account names beyond the public GitHub handle; no secrets, tokens or passwords; no internal hostnames, server paths, local file paths or environment details; no software or version banners, debug output or stack traces; no lists of connected services or accounts; no notes about where defences are weak; no `claude.ai/code/session` links. Error messages shown to users stay generic. Commits use the GitHub noreply address. Security notes describe what is protected, not how to get around it.
- **Before building:** list the security layers in the plan.

### Layer 2: websites

- A strict Content-Security-Policy: `default-src 'none'`, then allow only `'self'` for what the page needs; `base-uri 'none'`; `form-action 'none'` unless a form is needed; `upgrade-insecure-requests`.
- No third-party scripts, fonts or trackers. Self-host them.
- HTTPS enforced.
- Referrer policy `no-referrer` or `strict-origin`.
- A `/.well-known/security.txt` file.
- An automated check that every page keeps the policy.

This app uses the microphone, so "minimal device permissions" also applies: the tuner's existing protections in `SECURITY.md` stay as they are.

How to report a problem privately: see `SECURITY.md`.
