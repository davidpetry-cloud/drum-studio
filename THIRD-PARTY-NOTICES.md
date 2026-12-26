# Third-party notices

Drum Studio's own code and content are licensed as described in `LICENSE`
(PolyForm Noncommercial 1.0.0 for code, CC BY-NC 4.0 for content). It also
includes the third-party components below, which keep their own licenses.
Those licenses apply only to these components.

## Fonts: SIL Open Font License 1.1

Served from `fonts/`. The full license text for each family is in that folder.

| Font | Copyright | License file |
|---|---|---|
| Outfit | The Outfit Project Authors | `fonts/OFL-outfit.txt` |
| DM Mono | The DM Mono Project Authors | `fonts/OFL-dm-mono.txt` |
| Cormorant Garamond | The Cormorant Project Authors | `fonts/OFL-cormorant-garamond.txt` |

The OFL lets the fonts be bundled with software as long as the license comes
with them and the fonts are not sold on their own.

## Dart SDK runtime: BSD 3-Clause

`js/metronome.js`, `js/tuning.js` and `js/kits.js` are compiled from this
repository's Dart code with the Dart SDK's `dart compile js`. The output
includes parts of the Dart runtime and core libraries, under this license:

```
Copyright 2012, the Dart project authors.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are
met:
    * Redistributions of source code must retain the above copyright
      notice, this list of conditions and the following disclaimer.
    * Redistributions in binary form must reproduce the above
      copyright notice, this list of conditions and the following
      disclaimer in the documentation and/or other materials provided
      with the distribution.
    * Neither the name of Google LLC nor the names of its
      contributors may be used to endorse or promote products derived
      from this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS
"AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR
A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT
OWNER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT
LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

## Development tools (not distributed)

The browser checks in `tests/ui` use `playwright-core` (Apache License 2.0,
copyright Microsoft Corporation), pinned to an exact version with a lockfile.
It runs only on a developer's machine and in CI; the Pages build copies a fixed
list of files, so nothing from it is published. Its license and notice ship
with the package.

## Research sources

The tuning guide links to the published articles it draws on (listed on the
Tuning page and in `dart/lib/tuning_data.dart`). Their text is not copied;
the guide summarizes them in its own words and links to them.
