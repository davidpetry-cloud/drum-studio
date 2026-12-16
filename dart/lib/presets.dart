/// Saved tempos ("presets"): a name plus everything needed to rebuild a
/// [Groove]. Stored as JSON in the browser; anything read back is checked,
/// because storage can hold old or hand-edited data.
library;

import 'dart:convert';

import 'kits.dart';
import 'rhythm.dart';

class Preset {
  Preset({
    required this.name,
    required this.bpm,
    required this.meter,
    required this.levels,
    this.sub = Subdivision.none,
    this.swing = 50,
    this.dottedBeat = false,
    this.sound,
  });

  factory Preset.of(String name, Groove g, {SoundFeel? sound}) => Preset(
    name: cleanName(name),
    bpm: g.bpm,
    meter: g.meter,
    levels: [...g.levels],
    sub: g.sub,
    swing: g.swing,
    dottedBeat: g.dottedBeat,
    sound: sound,
  );

  static const maxName = 40;

  final String name;
  final int bpm;
  final Meter meter;
  final List<Level> levels;
  final Subdivision sub;
  final int swing;
  final bool dottedBeat;

  /// The kit and feel saved with it; null for presets saved before kits.
  final SoundFeel? sound;

  void applyTo(Groove g) {
    g
      ..bpm = bpm
      ..meter = meter
      ..levels = [...levels]
      ..sub = sub
      ..swing = swing
      ..dottedBeat = dottedBeat && meter.isCompound;
  }

  /// "Songo · 112 · 4/4 · 16ths"
  String get summary {
    final parts = [
      '$bpm BPM${dottedBeat ? ' (dotted quarter)' : ''}',
      meter.label,
      if (sub != Subdivision.none) sub.label.replaceAll(RegExp(r' \(\d\)'), ''),
      if (sub.canSwing && swing > 50) 'swing $swing%',
      ?sound?.mainKit.name,
    ];
    return parts.join(' · ');
  }

  Map<String, Object> toJson() => {
    'name': name,
    'bpm': bpm,
    'meter': meter.code,
    'levels': [for (final l in levels) l.name],
    'sub': sub.name,
    'swing': swing,
    'dotted': dottedBeat,
    if (sound case final s?) 'sound': s.toJson(),
  };

  /// Returns null if [json] is not a usable preset.
  static Preset? fromJson(Object? json) {
    if (json is! Map) return null;
    final name = json['name'], bpm = json['bpm'], meterCode = json['meter'];
    if (name is! String || name.trim().isEmpty) return null;
    if (bpm is! num || meterCode is! String) return null;
    final meter = Meter.tryParse(meterCode);
    if (meter == null) return null;
    final rawLevels = json['levels'];
    var levels = rawLevels is List
        ? [for (final l in rawLevels) Level.byName('$l')]
        : meter.defaultLevels();
    if (levels.length != meter.beats) levels = meter.defaultLevels();
    final swing = json['swing'];
    return Preset(
      name: cleanName(name),
      bpm: clampBpm(bpm),
      meter: meter,
      levels: levels,
      sub: Subdivision.byName('${json['sub']}'),
      swing: swing is num
          ? swing.round().clamp(Groove.minSwing, Groove.maxSwing)
          : 50,
      dottedBeat: json['dotted'] == true && meter.isCompound,
      sound: json['sound'] is Map ? SoundFeel.fromJson(json['sound']) : null,
    );
  }

  /// Trims, collapses spaces and caps the length.
  static String cleanName(String raw) {
    final name = raw.trim().replaceAll(RegExp(r'\s+'), ' ');
    return name.length > maxName ? name.substring(0, maxName) : name;
  }
}

String encodePresets(List<Preset> presets) =>
    jsonEncode([for (final p in presets) p.toJson()]);

/// Never throws: bad JSON or bad entries are skipped.
List<Preset> decodePresets(String? text) {
  if (text == null || text.isEmpty) return [];
  Object? data;
  try {
    data = jsonDecode(text);
  } on FormatException {
    return [];
  }
  if (data is! List) return [];
  return [
    for (final item in data)
      if (Preset.fromJson(item) case final p?) p,
  ];
}

/// Saving under a name that already exists replaces it (names match
/// ignoring case). Newest first.
List<Preset> upsert(List<Preset> presets, Preset preset) => [
  preset,
  for (final p in presets)
    if (p.name.toLowerCase() != preset.name.toLowerCase()) p,
];

/// Where a sweet spot's range comes from.
class TempoSource {
  const TempoSource(this.title, this.url);
  final String title;
  final String url;
}

const wikiTempo = TempoSource(
  'Tempo, Wikipedia',
  'https://en.wikipedia.org/wiki/Tempo',
);

/// Groups for the sweet-spot list, in page order.
enum SpotFamily {
  popSoul('Rock, funk, soul and hip-hop'),
  latin('Latin and world'),
  electronic('Electronic'),
  scoring('Scoring: Italian tempo marks');

  const SpotFamily(this.label);
  final String label;
}

/// A style's usual tempo range, as its source states it, and a starting
/// tempo inside it. The tempo is the middle of the range unless the source
/// names a typical value; it is a starting point, not a rule.
class SweetSpot {
  const SweetSpot(
    this.family,
    this.name,
    this.range,
    this.bpm,
    this.source, {
    this.sub = Subdivision.none,
    this.note = '',
    this.meter = '4/4',
    this.also,
  });

  final SpotFamily family;
  final String name;

  /// As the source puts it, e.g. "120–150" or "about 90".
  final String range;
  final int bpm;
  final TempoSource source;
  final Subdivision sub;
  final String note;
  final String meter;

  /// A second source, where two disagree or one confirms the other.
  final TempoSource? also;

  Preset get preset {
    final m = Meter.tryParse(meter) ?? Meter(4, 4);
    return Preset(
      name: name,
      bpm: bpm,
      meter: m,
      levels: m.defaultLevels(),
      sub: sub,
    );
  }

  /// "135 BPM · usual 120–150 · four on the floor"
  String get summary =>
      ['$bpm BPM', 'usual $range', if (note.isNotEmpty) note].join(' · ');
}

/// Every range below is quoted from its source, checked 9 December 2026.
/// "Examples" means the source gives tempos of example grooves, not a range.
/// A style with no sourced tempo isn't listed.
List<SweetSpot> sweetSpots() {
  const northern = TempoSource(
    'Northern soul, Wikipedia',
    'https://en.wikipedia.org/wiki/Northern_soul',
  );
  const trap = TempoSource(
    'Trap music, Wikipedia',
    'https://en.wikipedia.org/wiki/Trap_music',
  );
  const salsa = TempoSource(
    'Salsa music, Wikipedia',
    'https://en.wikipedia.org/wiki/Salsa_music',
  );
  const afrobeats = TempoSource(
    'Afrobeats, Wikipedia',
    'https://en.wikipedia.org/wiki/Afrobeats',
  );
  const house = TempoSource(
    'House music, Wikipedia',
    'https://en.wikipedia.org/wiki/House_music',
  );
  const techno = TempoSource(
    'Techno, Wikipedia',
    'https://en.wikipedia.org/wiki/Techno',
  );
  const trance = TempoSource(
    'Trance music, Wikipedia',
    'https://en.wikipedia.org/wiki/Trance_music',
  );
  const dnb = TempoSource(
    'Drum and bass, Wikipedia',
    'https://en.wikipedia.org/wiki/Drum_and_bass',
  );
  const dubstep = TempoSource(
    'Dubstep, Wikipedia',
    'https://en.wikipedia.org/wiki/Dubstep',
  );
  const downtempo = TempoSource(
    'Downtempo, Wikipedia',
    'https://en.wikipedia.org/wiki/Downtempo',
  );
  const ableton = TempoSource(
    'Tempo and genre, Ableton Learning Music',
    'https://learningmusic.ableton.com/make-beats/tempo-and-genre.html',
  );
  const punk = TempoSource(
    'A drummer’s guide to punk, Drumeo',
    'https://www.drumeo.com/beat/a-drummers-guide-to-punk/',
  );
  const soulFunk = TempoSource(
    'The ultimate guide to soul and funk drumming, Drumeo',
    'https://www.drumeo.com/beat/the-ultimate-guide-to-soul-and-funk-drumming/',
  );
  const samba = TempoSource(
    'Samba (ballroom dance), Wikipedia',
    'https://en.wikipedia.org/wiki/Samba_(ballroom_dance)',
  );
  const f = SpotFamily.popSoul,
      l = SpotFamily.latin,
      e = SpotFamily.electronic,
      sc = SpotFamily.scoring;
  return const [
    SweetSpot(f, 'Punk rock', 'examples 142–168', 155, punk),
    SweetSpot(f, 'Pop punk', 'examples 180–200', 190, punk),
    SweetSpot(
      f,
      'Funk',
      'examples 98–115',
      106,
      soulFunk,
      sub: Subdivision.sixteenths,
    ),
    SweetSpot(
      f,
      'New Orleans funk',
      'examples 88–100',
      94,
      soulFunk,
      sub: Subdivision.sixteenths,
    ),
    SweetSpot(
      f,
      'Motown',
      'examples 128–171',
      128,
      soulFunk,
      note: 'the classic Motown groove at 128',
    ),
    SweetSpot(
      f,
      'Neo-soul',
      'examples 70–80',
      75,
      soulFunk,
      note: 'medium to slow',
    ),
    SweetSpot(
      f,
      'Gospel shout',
      'about 150',
      150,
      soulFunk,
      note: 'gospel overall: examples 75–163',
    ),
    SweetSpot(f, 'Hip-hop', '60–100', 80, ableton),
    SweetSpot(f, 'Soul', '75–90', 82, wikiTempo),
    SweetSpot(f, 'Northern soul', '100 and up', 104, northern),
    SweetSpot(
      f,
      'Trap',
      '50–88 half-time',
      70,
      trap,
      sub: Subdivision.sixteenths,
      note: '140 counted in full',
    ),
    SweetSpot(l, 'Salsa', '160–220', 190, salsa),
    SweetSpot(
      l,
      'Samba (ballroom)',
      '100–104',
      102,
      samba,
      meter: '2/4',
      note: '50–52 bars a minute in 2/4',
    ),
    SweetSpot(
      l,
      'Afrobeats',
      'average 114 in 2025',
      114,
      afrobeats,
      note: 'was 119 in 2015',
    ),
    SweetSpot(
      e,
      'House',
      '115–130',
      122,
      house,
      note: 'four on the floor',
      also: ableton,
    ),
    SweetSpot(
      e,
      'Techno',
      '120–150',
      132,
      techno,
      note: 'Ableton: 120–140',
      also: ableton,
    ),
    SweetSpot(
      e,
      'Trance',
      '120–150',
      135,
      trance,
      note: 'recent styles 120–135',
    ),
    SweetSpot(
      e,
      'Dubstep',
      '132–142',
      140,
      dubstep,
      note: 'most at 140, half-time feel; Ableton: 135–145',
      also: ableton,
    ),
    SweetSpot(
      e,
      'Drum and bass',
      '160–180',
      174,
      dnb,
      note: 'mostly 170–180 since 1996',
      also: ableton,
    ),
    SweetSpot(e, 'Dub', '60–90', 75, ableton),
    SweetSpot(e, 'Downtempo', 'about 90', 90, downtempo),
    SweetSpot(sc, 'Largo', '40–66', 53, wikiTempo),
    SweetSpot(sc, 'Adagio', '44–76', 60, wikiTempo),
    SweetSpot(sc, 'Andante', '56–108', 82, wikiTempo),
    SweetSpot(sc, 'Moderato', '108–120', 114, wikiTempo),
    SweetSpot(sc, 'Allegro', '120–156', 138, wikiTempo),
    SweetSpot(sc, 'Presto', '168–200', 184, wikiTempo),
  ];
}

// ---- Remembering which sections are open ------------------------------------

/// The main page's sections that fold away, in page order. Which ones were
/// left open is remembered on this device, so a returning player finds the
/// page laid out the way they left it.
const foldIds = ['feel-fold', 'trainers-fold', 'presets-fold', 'keys-fold'];

/// The known fold ids found in [stored], in page order. Anything else in the
/// stored data (unknown names, numbers, a lone string) is ignored, so stored
/// data can only ever open these sections.
List<String> openFolds(Object? stored) => stored is List
    ? [for (final id in foldIds) if (stored.contains(id)) id]
    : const [];
