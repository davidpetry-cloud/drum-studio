/// Sound kits shared by the Metronome and the Lab: what each kit plays for
/// each job, as recipes of short synthesised layers (no sample files, nothing
/// fetched). No browser APIs here, so the data is checked on the command line.
///
/// These are synthesised approximations of each instrument, tuned by ear as
/// starting points, not recordings or measurements of real instruments.
library;

import 'dart:math' as math;

/// The job a hit does. The Metronome uses the first four; the Lab also uses
/// a count-in, the polyrhythm's low pulse and a soft subdivision tick.
enum Role {
  accent('a'),
  normal('n'),
  ghost('g'),
  sub('s'),
  countIn('c'),
  pulse('p'),
  tick('q');

  const Role(this.letter);
  final String letter;

  static Role? byLetter(String letter) {
    for (final r in values) {
      if (r.letter == letter) return r;
    }
    return null;
  }
}

enum Family {
  classic('Classic clicks'),
  hand('Hand percussion'),
  drumKit('Drum kit'),
  bells('Bells and pitched'),
  electronic('Electronic');

  const Family(this.label);
  final String label;
}

sealed class Layer {
  const Layer({required this.gain, required this.decay, this.attack = 0.004});

  /// Peak level (before the kit's role and feel scaling).
  final double gain;

  /// Seconds from the hit to near silence (an exponential fall).
  final double decay;

  /// Seconds to rise to [gain]; 0 starts at full level.
  final double attack;
}

/// A pitched layer: an oscillator that sweeps from [from] down (or up) to
/// [hz] over [sweep] seconds, optionally bending afterwards (a tabla bayan's
/// heel-pressure rise) and optionally through its own filter.
class Tone extends Layer {
  const Tone(
    this.hz, {
    required super.gain,
    required super.decay,
    super.attack,
    double? from,
    this.sweep = 0.012,
    this.wave = 'sine',
    this.bend = 0,
    this.filter,
    this.filterHz = 0,
    this.filterQ = 1,
    this.soft,
  }) : fromHz = from ?? hz * 1.2;

  final double hz;
  final double fromHz;
  final double sweep;
  final String wave;

  /// 0 for none; otherwise the pitch ends at hz × bend.
  final double bend;

  /// 'lowpass' or 'bandpass', or null for no filter of its own.
  final String? filter;
  final double filterHz;
  final double filterQ;

  /// Played instead when the ear-comfort filter is on, for tones pitched
  /// in the 2 to 5 kHz band (a triangle).
  final Tone? soft;
}

/// An unpitched layer: filtered noise.
class Noise extends Layer {
  const Noise(
    this.hz, {
    required super.gain,
    required super.decay,
    super.attack = 0.002,
    this.q = 1,
    this.filter = 'bandpass',
    this.soft,
  });

  final double hz;
  final double q;

  /// 'bandpass' or 'highpass'.
  final String filter;

  /// Played instead when the ear-comfort filter is on, for very bright noise
  /// (hi-hats) that the filter would otherwise silence.
  final Noise? soft;
}

class Kit {
  const Kit(
    this.id,
    this.name,
    this.family,
    this.hits, {
    this.note = '',
    this.comfortNote = '',
    this.selfFiltered = false,
  });

  final String id;
  final String name;
  final Family family;
  final Map<Role, List<Layer>> hits;

  /// One line shown under the menu (empty for none).
  final String note;

  /// How the ear-comfort filter changes this kit (empty if it barely does).
  final String comfortNote;

  /// Its layers carry their own low-pass, so the comfort filter is skipped.
  final bool selfFiltered;

  /// Classic clicks keep their familiar sound: the comfort filter never
  /// changes them, and the Lab (which keeps every sound soft) leaves them out.
  bool get classic => family == Family.classic;

  /// The layers for [role]. A kit need not define the Lab-only roles: a
  /// count-in or pulse falls back to a normal hit, and a tick to a softer
  /// subdivision hit.
  List<Layer> layersFor(Role role) {
    if (hits[role] case final l?) return l;
    return switch (role) {
      Role.countIn || Role.pulse => hits[Role.normal]!,
      Role.tick => [for (final l in hits[Role.sub]!) _scaled(l, 0.6)],
      _ => hits[Role.normal]!,
    };
  }
}

Layer _scaled(Layer l, double k) => switch (l) {
  Tone t => Tone(
    t.hz,
    gain: t.gain * k,
    decay: t.decay,
    attack: t.attack,
    from: t.fromHz,
    sweep: t.sweep,
    wave: t.wave,
    bend: t.bend,
    filter: t.filter,
    filterHz: t.filterHz,
    filterQ: t.filterQ,
    soft: t.soft == null ? null : _scaled(t.soft!, k) as Tone,
  ),
  Noise n => Noise(
    n.hz,
    gain: n.gain * k,
    decay: n.decay,
    attack: n.attack,
    q: n.q,
    filter: n.filter,
    soft: n.soft == null ? null : _scaled(n.soft!, k) as Noise,
  ),
};

// ---- Feel ---------------------------------------------------------------------

/// The sound settings a drummer can change. Everything read back from
/// storage goes through [SoundFeel.fromJson], which only accepts known kit
/// ids and clamps every number to its range.
class SoundFeel {
  const SoundFeel({
    this.kit = 'wood',
    this.subKit = '',
    this.accent = 50,
    this.tone = 0,
    this.pitch = 0,
    this.length = 100,
    this.comfort = true,
  });

  static const minTone = -100, maxTone = 100;
  static const minPitch = -12, maxPitch = 12;
  static const minLength = 50, maxLength = 200;

  final String kit;

  /// The subdivisions' kit; empty means the same as [kit].
  final String subKit;

  /// 0–100: how much louder accents are (50 is the kit as designed).
  final int accent;

  /// -100 (dark) to 100 (bright).
  final int tone;

  /// Semitones, -12 to 12.
  final int pitch;

  /// Percent of the kit's own ring, 50 (short) to 200 (ringing).
  final int length;

  /// The ear-comfort filter (two low-pass stages, 24 dB an octave above
  /// 1.2 kHz) on the non-classic kits.
  final bool comfort;

  Kit get mainKit => kitById(kit) ?? kits.first;
  Kit get subdivisionKit => kitById(subKit) ?? mainKit;

  /// Multiplies every frequency.
  double get pitchRatio => math.pow(2, pitch / 12).toDouble();

  /// Multiplies every decay.
  double get lengthRatio => length / 100;

  /// Multiplies accent hits: 0.5 to 1.5.
  double get accentRatio => 0.5 + accent / 100;

  /// High-shelf gain in decibels, ±9 at the ends.
  double get shelfDb => tone / 100 * 9;

  SoundFeel copyWith({
    String? kit,
    String? subKit,
    int? accent,
    int? tone,
    int? pitch,
    int? length,
    bool? comfort,
  }) => SoundFeel.fromJson({
    ...toJson(),
    'kit': ?kit,
    'subKit': ?subKit,
    'accent': ?accent,
    'tone': ?tone,
    'pitch': ?pitch,
    'length': ?length,
    'comfort': ?comfort,
  });

  Map<String, Object> toJson() => {
    'kit': kit,
    'subKit': subKit,
    'accent': accent,
    'tone': tone,
    'pitch': pitch,
    'length': length,
    'comfort': comfort,
  };

  /// Never fails: unknown kits fall back, numbers are clamped.
  static SoundFeel fromJson(Object? json) {
    if (json is! Map) return const SoundFeel();
    int n(String key, int lo, int hi, int fallback) => switch (json[key]) {
      final num v when v.isFinite => v.round().clamp(lo, hi),
      _ => fallback,
    };
    final kit = json['kit'], sub = json['subKit'];
    return SoundFeel(
      kit: kit is String && kitById(kit) != null ? kit : 'wood',
      subKit: sub is String && kitById(sub) != null ? sub : '',
      accent: n('accent', 0, 100, 50),
      tone: n('tone', minTone, maxTone, 0),
      pitch: n('pitch', minPitch, maxPitch, 0),
      length: n('length', minLength, maxLength, 100),
      comfort: json['comfort'] != false,
    );
  }

  @override
  bool operator ==(Object other) =>
      other is SoundFeel && '${other.toJson()}' == '${toJson()}';

  @override
  int get hashCode => '${toJson()}'.hashCode;
}

Kit? kitById(String id) {
  for (final k in kits) {
    if (k.id == id) return k;
  }
  return null;
}

/// The kits the Lab offers: everything except the classic clicks.
Iterable<Kit> get labKits => kits.where((k) => !k.classic);

// ---- Strokes (the Lab's Phrase builder) --------------------------------------

/// One instrument stroke that the Lab's Phrase builder can put on a single
/// step, whatever kit is chosen. [letter] is its one-letter mark in a phrase
/// code; [short] is the label shown in the step's cell. The layers are a
/// normal hit; [strokeLayers] scales them for an accent or a ghost note.
/// Like the kits, these are synthesised approximations, not recordings.
class Stroke {
  const Stroke(this.letter, this.name, this.short, this.group, this.layers);

  final String letter;
  final String name;
  final String short;
  final String group;
  final List<Layer> layers;
}

/// How loud each level plays a stroke, compared with a normal hit.
const strokeLevels = {Role.accent: 1.35, Role.normal: 1.0, Role.ghost: 0.32};

/// The level letters a phrase code uses; no stroke letter may be one of
/// them, so a code always reads the same way.
const phraseLevelLetters = 'AxXgG-';

/// Every stroke, in menu order. Stroke names follow Wikipedia's Conga article
/// (open, slap, bass, heel and tip tones) and Tabla article (Na and the
/// resonant Ge, the bayan's flat Ka, and Dha as Na with Ge together).
final strokes = <Stroke>[
  const Stroke('o', 'Conga open tone', 'Op', 'Congas', [
    Tone(330, gain: 0.42, decay: 0.28, from: 380, sweep: 0.02),
  ]),
  const Stroke('s', 'Conga slap', 'Sl', 'Congas', [
    Noise(900, gain: 0.32, decay: 0.05),
    Tone(330, gain: 0.3, decay: 0.08),
  ]),
  const Stroke('b', 'Conga bass tone', 'Bs', 'Congas', [
    Tone(110, gain: 0.5, decay: 0.16, from: 150, sweep: 0.02),
  ]),
  Stroke('h', 'Conga heel', 'Hl', 'Congas', _heel(0.3)),
  const Stroke('p', 'Conga tip', 'Tp', 'Congas', [
    Tone(330, gain: 0.2, decay: 0.05),
    Noise(500, gain: 0.1, decay: 0.02),
  ]),
  Stroke('n', 'Tabla Na', 'Na', 'Tabla', _na(0.34)),
  Stroke('e', 'Tabla Ge', 'Ge', 'Tabla', _ge(0.38)),
  Stroke('d', 'Tabla Dha', 'Dha', 'Tabla', [..._na(0.22), ..._ge(0.24)]),
  Stroke('k', 'Tabla Ka', 'Ka', 'Tabla', _ka(0.22)),
  Stroke('l', 'Kick', 'Kik', 'Drum kit', _kick(0.6)),
  const Stroke('r', 'Rim (cross-stick)', 'Rim', 'Drum kit', [
    Tone(500, gain: 0.3, decay: 0.04, from: 600, wave: 'triangle'),
    Noise(1800, gain: 0.24, decay: 0.03, q: 2),
  ]),
  Stroke('c', 'Closed hi-hat', 'Hat', 'Drum kit', [_hatClosed(0.35)]),
  Stroke('w', 'Open hi-hat', 'OHt', 'Drum kit', [_hat(0.4, 0.18)]),
  Stroke('f', 'Pedal hi-hat', 'Ped', 'Drum kit', [_hatPedal(0.3)]),
  Stroke('y', 'Woodblock', 'Wd', 'Wood and bells', _woodSoft[Role.normal]!),
  Stroke('v', 'Cowbell', 'Cb', 'Wood and bells', _cowbell[Role.normal]!),
  Stroke('z', 'Shaker', 'Sh', 'Wood and bells', _shake(0.12)),
];

Stroke? strokeByLetter(String letter) {
  for (final s in strokes) {
    if (s.letter == letter) return s;
  }
  return null;
}

/// The layers of [stroke] played at [level] (accent, normal or ghost only).
List<Layer>? strokeLayers(Stroke stroke, Role level) {
  final k = strokeLevels[level];
  if (k == null) return null;
  return [for (final l in stroke.layers) _scaled(l, k)];
}

// ---- Recipes --------------------------------------------------------------------

typedef _Pitched = Map<Role, (double, double)>;

Map<Role, List<Layer>> _pitched(
  _Pitched notes,
  List<Layer> Function(double hz, double gain) make,
) => {
  for (final MapEntry(:key, :value) in notes.entries)
    key: make(value.$1, value.$2),
};

// Lab recipes (ported unchanged from the Lab's first seven kits).
List<Layer> _heel(double v) => [Tone(220, gain: v, decay: 0.06)];
List<Layer> _shake(double v) => [
  Noise(1000, gain: v * 2.6, decay: 0.07, q: 0.8, attack: 0.012),
];

Map<Role, List<Layer>> _conga(List<Layer> Function(double) low) => {
  Role.accent: [
    const Noise(900, gain: 0.32, decay: 0.05),
    const Tone(330, gain: 0.3, decay: 0.08),
  ],
  Role.normal: [
    const Tone(330, gain: 0.42, decay: 0.28, from: 380, sweep: 0.02),
  ],
  Role.ghost: [
    const Tone(330, gain: 0.1, decay: 0.05),
    const Noise(500, gain: 0.05, decay: 0.02),
  ],
  Role.sub: low(0.15),
  Role.countIn: [
    const Tone(247, gain: 0.34, decay: 0.3, from: 290, sweep: 0.02),
  ],
  Role.pulse: [const Tone(220, gain: 0.4, decay: 0.3, from: 260, sweep: 0.02)],
  Role.tick: low(0.09),
};

// Tabla, after Wikipedia's Tabla article: the small dayan gives the treble and
// tonal sounds; the bayan, lower, gives the bass and its pitch is changed with
// heel pressure; Dha is Na with Ge together.
List<Layer> _na(double v) => [
  Tone(440, gain: v, decay: 0.35, from: 460),
  Tone(880, gain: v * 0.3, decay: 0.16, from: 900),
  Noise(900, gain: v * 0.2, decay: 0.015, q: 3),
];
List<Layer> _ge(double v) => [
  Tone(220, gain: v, decay: 0.45, from: 240, sweep: 0.01, bend: 1.12),
];
List<Layer> _ka(double v) => [
  Noise(400, gain: v, decay: 0.04),
  Tone(200, gain: v * 0.5, decay: 0.03),
];

// Classic clicks, ported unchanged from the Metronome. Sub hits are 0.36 of
// full level at the default subdivision volume (0.6).
const _subAtDefault = 0.36 * 0.6;
List<Layer> _wood(double pitch, double level) => [
  Tone(
    pitch,
    gain: level * 2.2,
    decay: 0.04,
    attack: 0,
    from: pitch,
    wave: 'triangle',
    filter: 'bandpass',
    filterHz: pitch,
    filterQ: 6,
  ),
  Noise(pitch * 2, gain: level * 0.25, decay: 0.03, attack: 0, q: 1.5),
];

/// The comfort-filter stand-in for a hat: a shaker-like hiss around 1 kHz,
/// with a slower start so its click doesn't reach the 2 to 5 kHz band.
Noise _softHiss(double v, double decay) => Noise(
  1000,
  gain: v * 4,
  decay: math.max(decay, 0.05),
  q: 0.8,
  attack: 0.008,
);

// Bright noise for hats: full above 7 kHz, or a soft 1.1 kHz hiss under the
// comfort filter.
Noise _hat(double v, double decay, {double attack = 0.002}) => Noise(
  8000,
  gain: v,
  decay: decay,
  attack: attack,
  filter: 'highpass',
  soft: _softHiss(v, decay),
);

List<Layer> _kick(double v) => [
  Tone(55, gain: v, decay: 0.25, from: 140, sweep: 0.05),
];

List<Layer> _bell(double hz, double v, {double decay = 0.3}) => [
  Tone(hz, gain: v, decay: decay, from: hz, wave: 'triangle'),
  Tone(hz * 2.6, gain: v * 0.25, decay: decay * 0.5, from: hz * 2.6),
];

/// Every kit, in menu order within each family.
final kits = <Kit>[
  // Classic clicks
  Kit('wood', 'Woodblock (classic)', Family.classic, {
    Role.accent: [..._woodA],
    Role.normal: [..._woodN],
    Role.ghost: [..._woodG],
    Role.sub: [..._woodS],
  }),
  const Kit('beep', 'Beep', Family.classic, {
    Role.accent: [
      const Tone(1760, gain: 1, decay: 0.05, attack: 0, from: 1760),
    ],
    Role.normal: [
      const Tone(1320, gain: 0.6, decay: 0.05, attack: 0, from: 1320),
    ],
    Role.ghost: [
      const Tone(1320, gain: 0.24, decay: 0.05, attack: 0, from: 1320),
    ],
    Role.sub: [
      const Tone(880, gain: _subAtDefault, decay: 0.05, attack: 0, from: 880),
    ],
  }),
  const Kit('stick', 'Stick click', Family.classic, {
    Role.accent: [const Noise(3200, gain: 1.4, decay: 0.03, attack: 0, q: 1.5)],
    Role.normal: [
      const Noise(2500, gain: 0.84, decay: 0.03, attack: 0, q: 1.5),
    ],
    Role.ghost: [
      const Noise(2500, gain: 0.336, decay: 0.03, attack: 0, q: 1.5),
    ],
    Role.sub: [
      const Noise(
        1800,
        gain: _subAtDefault * 1.4,
        decay: 0.03,
        attack: 0,
        q: 1.5,
      ),
    ],
  }),
  // Soft tones (the Lab's original sound): pure sines on musical notes, each
  // through its own low-pass.
  Kit('soft', 'Soft tones', Family.bells, {
    Role.accent: [_softTone(880, 0.9)],
    Role.normal: [_softTone(659, 0.6)],
    Role.ghost: [_softTone(659, 0.2)],
    Role.sub: [_softTone(440, 0.3)],
    Role.countIn: [_softTone(554, 0.5)],
    Role.pulse: [_softTone(440, 0.45)],
    Role.tick: [_softTone(440, 0.18)],
  }, selfFiltered: true),
  Kit('woodsoft', 'Woodblock (soft)', Family.hand, _woodSoft),
  Kit('conga', 'Congas', Family.hand, _congaHeel),
  Kit(
    'congash',
    'Congas + shaker',
    Family.hand,
    _congaShake,
    note: 'The shaker plays the subdivisions.',
  ),
  const Kit('bongo', 'Bongos', Family.hand, {
    Role.accent: [
      const Noise(1100, gain: 0.25, decay: 0.03),
      const Tone(420, gain: 0.32, decay: 0.1, from: 500),
    ],
    Role.normal: [
      const Tone(420, gain: 0.34, decay: 0.14, from: 470, sweep: 0.015),
    ],
    Role.ghost: [const Tone(420, gain: 0.09, decay: 0.04)],
    Role.sub: [const Tone(300, gain: 0.14, decay: 0.08, from: 330)],
    Role.countIn: [const Tone(300, gain: 0.3, decay: 0.16, from: 340)],
    Role.pulse: [const Tone(280, gain: 0.36, decay: 0.18, from: 320)],
    Role.tick: [const Tone(300, gain: 0.08, decay: 0.05)],
  }),
  const Kit('cajon', 'Cajón', Family.hand, {
    Role.accent: [
      const Tone(95, gain: 0.6, decay: 0.2, from: 160, sweep: 0.03),
      const Noise(300, gain: 0.12, decay: 0.04),
    ],
    Role.normal: [
      const Noise(1600, gain: 0.34, decay: 0.07, q: 0.9),
      const Tone(240, gain: 0.2, decay: 0.06),
    ],
    Role.ghost: [
      const Noise(900, gain: 0.1, decay: 0.03, q: 1.2, attack: 0.006),
    ],
    Role.sub: [
      const Noise(900, gain: 0.13, decay: 0.03, q: 1.2, attack: 0.006),
    ],
    Role.countIn: [
      const Tone(110, gain: 0.45, decay: 0.18, from: 170, sweep: 0.03),
    ],
    Role.pulse: [
      const Tone(95, gain: 0.55, decay: 0.2, from: 160, sweep: 0.03),
    ],
    Role.tick: [
      const Noise(900, gain: 0.07, decay: 0.025, q: 1.2, attack: 0.006),
    ],
  }, note: 'Bass tone on accents, slap on the other beats.'),
  Kit('tabla', 'Tabla', Family.hand, _tabla),
  Kit(
    'agogo',
    'Agogô bells',
    Family.hand,
    _agogo,
    note: 'High bell on accents, low bell on the other beats.',
  ),
  const Kit('xstick', 'Cross-stick', Family.drumKit, {
    Role.accent: [
      const Tone(500, gain: 0.4, decay: 0.04, from: 600, wave: 'triangle'),
      const Noise(1800, gain: 0.32, decay: 0.03, q: 2),
    ],
    Role.normal: [
      const Tone(500, gain: 0.3, decay: 0.04, from: 600, wave: 'triangle'),
      const Noise(1800, gain: 0.24, decay: 0.03, q: 2),
    ],
    Role.ghost: [
      const Tone(500, gain: 0.1, decay: 0.03, from: 560, wave: 'triangle'),
    ],
    Role.sub: [
      const Tone(440, gain: 0.14, decay: 0.03, from: 500, wave: 'triangle'),
    ],
    Role.pulse: [const Tone(180, gain: 0.32, decay: 0.12)],
  }),
  Kit(
    'hihat',
    'Hi-hat',
    Family.drumKit,
    {
      Role.accent: [_hat(0.45, 0.18)],
      Role.normal: [_hatClosed(0.35)],
      Role.ghost: [_hatClosed(0.12)],
      Role.sub: [_hatPedal(0.2)],
      Role.countIn: [_hatPedal(0.3)],
      Role.pulse: [_hatClosed(0.35)],
      Role.tick: [_hatClosed(0.08)],
    },
    note: 'Open on accents, closed on beats, pedal on subdivisions.',
    comfortNote: 'With the ear-comfort filter on it plays as a soft hiss.',
  ),
  Kit('ride', 'Ride bell', Family.drumKit, {
    Role.accent: [..._rideA],
    Role.normal: [..._rideN],
    Role.ghost: [..._rideG],
    Role.sub: [..._rideS],
    Role.pulse: [..._rideP],
  }),
  Kit('kickhat', 'Kick and hat', Family.drumKit, {
    Role.accent: [..._kickA, _hatClosed(0.3)],
    Role.normal: [..._kickN],
    Role.ghost: [..._kickG],
    Role.sub: [_hatClosed(0.3)],
    Role.countIn: [_hatPedal(0.4)],
    Role.pulse: [..._kickP],
    Role.tick: [_hatClosed(0.15)],
  }, note: 'Kick on the beats, hat on the subdivisions.'),
  Kit(
    'claves',
    'Claves',
    Family.bells,
    _claves,
    note: 'Tuned down and softer than real claves, to stay easy on the ears.',
  ),
  Kit(
    'cowbell',
    'Cowbell',
    Family.bells,
    _cowbell,
    note: 'Tuned down and softer than a real cowbell.',
  ),
  Kit(
    'triangle',
    'Triangle',
    Family.bells,
    {
      Role.accent: [_tri(0.25, 0.8)],
      Role.normal: [_tri(0.17, 0.7)],
      Role.ghost: [_tri(0.06, 0.3)],
      Role.sub: [_tri(0.08, 0.25)],
    },
    comfortNote:
        'A triangle rings above 2 kHz, so with the ear-comfort filter on it '
        'plays a softer, lower bell.',
  ),
  Kit('marimba', 'Marimba', Family.bells, {
    Role.accent: [..._marimbaA],
    Role.normal: [..._marimbaN],
    Role.ghost: [..._marimbaG],
    Role.sub: [..._marimbaS],
    Role.countIn: [..._marimbaC],
    Role.pulse: [..._marimbaP],
    Role.tick: [..._marimbaQ],
  }, note: 'Pitched: G on accents, C on beats, E on subdivisions.'),
  Kit('machine', 'Drum machine', Family.electronic, {
    Role.accent: [..._machineKick],
    Role.normal: [..._machineRim],
    Role.ghost: [_elecHat(0.15)],
    Role.sub: [_elecHat(0.25)],
    Role.countIn: [..._machineRim],
    Role.pulse: [..._machineKick],
    Role.tick: [_elecHat(0.1)],
  }, note: 'Kick on accents, rim on beats, hat on subdivisions.'),
  Kit('digital', 'Digital click', Family.electronic, {
    Role.accent: [_blip(1500, 0.7)],
    Role.normal: [_blip(1000, 0.5)],
    Role.ghost: [_blip(1000, 0.16)],
    Role.sub: [_blip(750, 0.22)],
    Role.countIn: [_blip(1250, 0.4)],
    Role.pulse: [_blip(500, 0.45)],
    Role.tick: [_blip(750, 0.1)],
  }),
];

Tone _softTone(double hz, double v) => Tone(
  hz,
  gain: v * 0.5,
  decay: 0.09,
  from: hz * 1.25,
  filter: 'lowpass',
  filterHz: 1200,
  filterQ: 0.5,
);

Noise _hatClosed(double v) => _hat(v, 0.04);
Noise _hatPedal(double v) => _hat(v * 0.8, 0.06, attack: 0.008);
Noise _elecHat(double v) => Noise(
  9000,
  gain: v,
  decay: 0.03,
  filter: 'highpass',
  soft: _softHiss(v, 0.03),
);
Tone _tri(double v, double decay) => Tone(
  2600,
  gain: v,
  decay: decay,
  from: 2600,
  attack: 0.002,
  soft: Tone(1175, gain: v * 1.6, decay: decay, from: 1175, attack: 0.004),
);
Tone _blip(double hz, double v) =>
    Tone(hz, gain: v, decay: 0.015, from: hz, attack: 0.001);

// Recipe tables built once (not const because they call helper functions).
final _woodA = _wood(1250, 1), _woodN = _wood(950, 0.6);
final _woodG = _wood(950, 0.24), _woodS = _wood(760, _subAtDefault);
final _rideA = _ride(720, 0.3, 0.6), _rideN = _ride(720, 0.2, 0.5);
final _rideG = _ride(720, 0.07, 0.3), _rideS = _ride(720, 0.1, 0.2);
final _rideP = _ride(540, 0.22, 0.5);
final _kickA = _kick(0.75), _kickN = _kick(0.6), _kickG = _kick(0.25);
final _kickP = _kick(0.7);
final _marimbaA = _marimba(784, 0.4), _marimbaN = _marimba(523, 0.34);
final _marimbaG = _marimba(523, 0.1), _marimbaS = _marimba(659, 0.14);
final _marimbaC = _marimba(587, 0.3), _marimbaP = _marimba(392, 0.34);
final _marimbaQ = _marimba(659, 0.07);
final _machineKick = [
  const Tone(50, gain: 0.9, decay: 0.3, from: 160, sweep: 0.06),
];
final _machineRim = [
  const Tone(800, gain: 0.3, decay: 0.035, from: 820, wave: 'square'),
  const Noise(2500, gain: 0.12, decay: 0.02),
];
final _woodSoft = _pitched(
  {
    Role.accent: (880, 0.42),
    Role.normal: (740, 0.3),
    Role.ghost: (740, 0.1),
    Role.sub: (587, 0.15),
    Role.countIn: (659, 0.25),
    Role.pulse: (494, 0.24),
    Role.tick: (587, 0.09),
  },
  (f, v) => [
    Tone(f, gain: v, decay: 0.07, from: f * 1.05, wave: 'triangle'),
    Noise(f, gain: v * 0.5, decay: 0.02, q: 6),
  ],
);
final _congaHeel = _conga(_heel), _congaShake = _conga(_shake);
final _tabla = {
  Role.accent: [..._na(0.22), ..._ge(0.22)],
  Role.normal: _na(0.34),
  Role.ghost: _ka(0.12),
  Role.sub: _ka(0.16),
  Role.countIn: _ge(0.36),
  Role.pulse: _ge(0.4),
  Role.tick: _ka(0.09),
};
final _claves = _pitched({
  Role.accent: (988, 0.34),
  Role.normal: (988, 0.24),
  Role.ghost: (988, 0.08),
  Role.sub: (880, 0.12),
  Role.countIn: (932, 0.2),
  Role.pulse: (784, 0.2),
  Role.tick: (880, 0.07),
}, (f, v) => [Tone(f, gain: v, decay: 0.09, from: f * 1.02)]);
final _cowbell = _pitched(
  {
    Role.accent: (540, 0.26),
    Role.normal: (540, 0.18),
    Role.ghost: (540, 0.07),
    Role.sub: (540, 0.09),
    Role.countIn: (480, 0.16),
    Role.pulse: (405, 0.18),
    Role.tick: (540, 0.05),
  },
  (f, v) {
    final d = v < 0.1 ? 0.05 : 0.25;
    return [
      Tone(f, gain: v, decay: d, from: f, wave: 'triangle'),
      Tone(f * 1.48, gain: v * 0.7, decay: d, from: f * 1.48, wave: 'triangle'),
    ];
  },
);
final _agogo = _pitched({
  Role.accent: (760, 0.3),
  Role.normal: (570, 0.24),
  Role.ghost: (570, 0.08),
  Role.sub: (760, 0.1),
  Role.countIn: (570, 0.2),
  Role.pulse: (570, 0.24),
  Role.tick: (760, 0.06),
}, (f, v) => _bell(f, v));

List<Layer> _ride(double hz, double v, double decay) => [
  Tone(hz, gain: v, decay: decay, from: hz),
  Tone(hz * 1.52, gain: v * 0.5, decay: decay * 0.8, from: hz * 1.52),
  Tone(hz * 2.4, gain: v * 0.3, decay: decay * 0.5, from: hz * 2.4),
];

List<Layer> _marimba(double hz, double v) => [
  Tone(hz, gain: v, decay: 0.45, from: hz),
  Tone(hz * 4, gain: v * 0.12, decay: 0.08, from: hz * 4),
];
