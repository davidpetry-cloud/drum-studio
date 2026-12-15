# Recording your own sounds for Drum Studio

Drum Studio's sounds are synthesised for now. Your own recordings will replace them, so every sound
in the app is yours (covered by the project's licence, with no third-party terms). This guide is
what to record and how, so the files drop straight in.

## What to record

Start with the sounds the Lab uses most. Record each at **three strengths**: soft (ghost),
medium and loud (accent).

| Group | Sounds |
|---|---|
| Kit | snare, snare ghost note, cross-stick, kick, closed hi-hat, open hi-hat, pedal hi-hat, ride, ride bell |
| Hand percussion | conga open, slap, bass, heel, tip; tabla Na, Ge, Dha, Ka (or the drums you have) |
| Small percussion | woodblock high and low, cowbell, shaker, claves, triangle |
| Pitched (for the Harmonic stack) | one mallet or soft key instrument, notes from A2 to A3 if you can |

Two or three takes of each are plenty. I'll pick the cleanest one.

## How to record

- **Room:** quiet and not too echoey. A rug and soft furnishings help.
- **Mic:** 30 to 60 cm from the instrument, the same distance for all three strengths.
- **Levels:** loud hits peak around −6 dB, never in the red. No compression, reverb or EQ.
- **Format:** WAV, 48 kHz (44.1 kHz is fine), 24-bit (16-bit is fine), mono.
- **Gap:** leave about 2 seconds of silence between hits so each one rings out.
- **GarageBand works:** record on an audio track with no effects, then Share, Export Song to Disk,
  as WAV (uncompressed).

## Naming

One file per sound and strength, all lower case, for example:
`snare-soft-1.wav`, `snare-medium-1.wav`, `snare-loud-1.wav`, `conga-slap-loud-2.wav`.
A long file with many hits is fine too. Say which sounds are in it and in what order.

## What happens next

1. Share the files with Claude in a session, or add them to the repository in a `samples-raw/`
   folder on a branch. They stay out of the published app until they're processed.
2. Claude trims each hit, evens out the levels, saves small compressed copies for the app (a few
   megabytes in all), and adds a sample player, with the synthesised sounds kept as a fallback.
3. The offline cache is bumped so installed copies pick up the new sounds, and nothing is fetched
   from other sites.

Please don't include sounds from GarageBand, Logic or other sample libraries. Their licences don't
allow shipping them inside an app.
