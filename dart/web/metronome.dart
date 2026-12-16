// Drum Studio metronome (index.html). Compiled to ../../js/metronome.js by
// build.sh. The controls stay hidden unless this runs and the browser can
// make sound, so the page never shows buttons that do nothing.
//
// Timing follows the Web Audio "lookahead" pattern: a short timer schedules
// clicks a little ahead on the audio clock, which is steady, while the beat
// lights follow along on animation frames.
import 'dart:convert';
import 'dart:js_interop';
import 'dart:js_interop_unsafe';
import 'dart:math' as math;

import 'package:drum_studio/kits.dart';
import 'package:drum_studio/presets.dart';
import 'package:drum_studio/rhythm.dart';

import 'dom.dart';
import 'sound.dart';

void main() {
  wireThemeToggle();
  wireInstall();
  registerServiceWorker();
  final panel = document.getElementById('metro');
  if (panel == null) return;
  if (!hasAudio) {
    document.getElementById('no-audio')?.hidden = false;
    return;
  }
  final metronome = Metronome()..wire();
  panel.hidden = false;
  metronome.updateTransport();
}

const _lastKey = 'ds-last';
const _presetsKey = 'ds-presets';
const _prefsKey = 'ds-prefs';

class Metronome {
  final groove = Groove();
  final speed = SpeedTrainer();
  final gap = GapTrainer();
  late final seq = Sequencer(groove, speed: speed, gap: gap);

  // Controls
  final Field bpmInput = el('bpm');
  final Field bpmRange = el('bpm-range');
  final Element tempoUnit = el('tempo-unit');
  final Element tempoWord = el('tempo-word');
  final Element startButton = el('start');
  final Element transport = el('transport');
  final Element quickStart = el('q-start');
  final Element quickBpm = el('q-bpm');
  final Element flash = el('flash');
  final Element position = el('position');
  final Element grid = el('grid');
  final Field beatsSelect = el('meter-beats');
  final Field unitSelect = el('meter-unit');
  final Field groupsSelect = el('meter-groups');
  final Element groupsRow = el('groups-row');
  final Element quick = el('meter-quick');
  final Element dottedRow = el('dotted-row');
  final Field dottedBox = el('dotted');
  final Field subSelect = el('sub');
  final Element swingRow = el('swing-row');
  final Field swingRange = el('swing');
  final Element swingOut = el('swing-out');
  final Field soundSelect = el('sound');
  final Field subSoundSelect = el('sub-sound');
  final Element kitNote = el('kit-note');
  final Field accentRange = el('accent-strength');
  final Field toneRange = el('tone');
  final Field pitchRange = el('pitch');
  final Field lengthRange = el('length');
  final Element accentOut = el('accent-out');
  final Element toneOut = el('tone-out');
  final Element pitchOut = el('pitch-out');
  final Element lengthOut = el('length-out');
  final Field comfortBox = el('comfort');
  final Element hearButton = el('hear-kit');
  final Element resetFeelButton = el('reset-feel');
  final Field volumeRange = el('volume');
  final Field subVolumeRange = el('sub-volume');
  final Element vibrateRow = el('vibrate-row');
  final Field vibrateBox = el('vibrate');
  final Field bigFlashBox = el('big-flash');
  final Field countInSelect = el('count-in');
  final Element tempoRangeEl = el('tempo-range');
  final Element tempoMeaningEl = el('tempo-meaning');
  final Field markPrev = el('bpm-prev');
  final Field markNext = el('bpm-next');
  final Element status = el('status');
  final Element myList = el('my-presets');
  final Element myEmpty = el('presets-empty');
  final Element undoBar = el('preset-undo');
  final Element undoText = el('preset-undo-text');
  final Element undoButton = el('preset-undo-btn');
  final Element speedProgress = el('speed-progress');
  final Element starterList = el('starter-presets');
  final Field presetName = el('preset-name');

  // Sound preferences
  SoundFeel feel = const SoundFeel();
  double volume = 0.8;
  double subVolume = 0.6;
  bool haptics = false;
  bool bigFlash = false;
  List<String> openIds = const [];
  int countIn = 0; // bars of count-in before the groove

  // Audio state
  AudioContext? _ctx;
  GainNode? _out;
  final KitPlayer _player = KitPlayer();
  bool _running = false;
  double _offset = 0; // audio time of the run's start
  Click? _pending;
  int? _timer;
  int? _frame;
  int? _flashTimer;
  final _queue = <(double, Click)>[];
  final _cells = <Element>[];
  final _ticks = <List<Element>>[]; // per cell, one per subdivision
  Element? _litTick;
  int _shownBpm = -1;

  final _taps = TapTempo();
  int? _tapTimer;
  int? _sayTimer;
  final _wake = WakeLock();
  List<Preset> _presets = [];
  (int, Preset)? _lastDeleted; // for Undo: where it was, and what
  int? _undoTimer;

  late final JSFunction _tickJs = _tick.toJS;
  late final JSFunction _drawJs = _draw.toJS;

  // ---- Setup --------------------------------------------------------------

  void wire() {
    _restore();
    _fillSelects();
    _buildQuickMeters();

    on(bpmRange, 'input', () => _setBpm(_int(bpmRange.value) ?? groove.bpm));
    on(bpmInput, 'input', () {
      final n = _int(bpmInput.value);
      if (n != null && n >= minBpm && n <= maxBpm) _setBpm(n, keepTyping: true);
    });
    on(bpmInput, 'change', () => _setBpm(_int(bpmInput.value) ?? groove.bpm));
    // Press and hold to keep going (audit #11).
    _holdToRepeat(el('bpm-down'), -1);
    _holdToRepeat(el('bpm-up'), 1);
    // Step along the classic metronome marks (by 2, 3, 4, 6 or 8).
    onId('bpm-prev', 'click', () => _setBpm(previousMark(groove.bpm)));
    onId('bpm-next', 'click', () => _setBpm(nextMark(groove.bpm)));
    on(startButton, 'click', toggle);
    onId('tap', 'click', _tap);
    on(quickStart, 'click', toggle);
    onId('q-tap', 'click', _tap);
    _holdToRepeat(el('q-down'), -1);
    _holdToRepeat(el('q-up'), 1);
    // Show the quick controls only while the main Start button is out of view.
    document.addEventListener('scroll', ((JSAny? _) => updateTransport()).toJS);
    onWindow('resize', updateTransport);

    on(beatsSelect, 'change', _meterFromSelects);
    on(unitSelect, 'change', _meterFromSelects);
    on(groupsSelect, 'change', () {
      final m = Meter.tryParse(groupsSelect.value);
      if (m != null) _setMeter(m);
    });
    on(dottedBox, 'change', () {
      groove.dottedBeat = dottedBox.checked;
      _showTempo();
      _save();
    });
    onId('reset-accents', 'click', () {
      groove.levels = groove.meter.defaultLevels();
      _buildGrid();
      _save();
      _say('Accents reset.');
    });

    on(subSelect, 'change', () {
      groove.sub = Subdivision.byName(subSelect.value);
      _showSwing();
      _buildGrid();
      _save();
    });
    on(swingRange, 'input', () {
      groove.swing = _int(swingRange.value) ?? 50;
      _showSwing();
      _save();
    });

    _fillKitMenus();
    on(soundSelect, 'change', () {
      _setFeel(feel.copyWith(kit: soundSelect.value));
      _say('Sound: ${feel.mainKit.name}.');
      if (!_running) _preview();
    });
    on(subSoundSelect, 'change', () {
      _setFeel(feel.copyWith(subKit: subSoundSelect.value));
      _say(
        'Subdivision sound: ${feel.subKit.isEmpty ? 'same as the beat' : feel.subdivisionKit.name}.',
      );
      if (!_running) _preview();
    });
    on(
      accentRange,
      'input',
      () => _setFeel(feel.copyWith(accent: _int(accentRange.value))),
    );
    on(
      toneRange,
      'input',
      () => _setFeel(feel.copyWith(tone: _int(toneRange.value))),
    );
    on(
      pitchRange,
      'input',
      () => _setFeel(feel.copyWith(pitch: _int(pitchRange.value))),
    );
    on(
      lengthRange,
      'input',
      () => _setFeel(feel.copyWith(length: _int(lengthRange.value))),
    );
    for (final r in [accentRange, toneRange, pitchRange, lengthRange]) {
      on(r, 'change', () {
        if (!_running) _preview();
      });
    }
    on(comfortBox, 'change', () {
      _setFeel(feel.copyWith(comfort: comfortBox.checked));
      _say(
        feel.comfort
            ? 'Ear-comfort filter on: bright sounds are softened.'
            : 'Bright: the comfort filter is off, so bright sounds play full.',
      );
      if (!_running) _preview();
    });
    on(hearButton, 'click', _preview);
    on(resetFeelButton, 'click', () {
      _setFeel(SoundFeel(kit: feel.kit));
      _say(
        'Feel reset: accent, tone, pitch and length back to the kit as designed, comfort filter on.',
      );
      if (!_running) _preview();
    });
    on(volumeRange, 'input', () {
      volume = (_int(volumeRange.value) ?? 80) / 100;
      _out?.gain.value = volume;
      _savePrefs();
    });
    on(subVolumeRange, 'input', () {
      subVolume = (_int(subVolumeRange.value) ?? 60) / 100;
      _savePrefs();
    });
    if (canVibrate) {
      vibrateRow.hidden = false;
      on(vibrateBox, 'change', () {
        haptics = vibrateBox.checked;
        _savePrefs();
      });
    }
    on(countInSelect, 'change', () {
      countIn = (_int(countInSelect.value) ?? 0).clamp(0, 2);
      _savePrefs();
    });
    on(bigFlashBox, 'change', () {
      bigFlash = bigFlashBox.checked;
      _savePrefs();
    });

    // Remember which sections are open, so the page returns as it was left.
    for (final id in foldIds) {
      onId(id, 'toggle', _savePrefs);
    }

    _wireTrainers();
    _wirePresets();
    _wireKeys();
    document.addEventListener(
      'visibilitychange',
      ((JSAny? _) {
        if (!document.hidden && _running && _wake.wanted) _wake.acquire();
      }).toJS,
    );

    _showAll();
  }

  void _fillSelects() {
    for (var n = 1; n <= Meter.maxBeats; n++) {
      beatsSelect.appendChild(
        make('option', text: '$n')..setAttribute('value', '$n'),
      );
    }
    for (final u in Meter.units) {
      unitSelect.appendChild(
        make('option', text: '$u')..setAttribute('value', '$u'),
      );
    }
    for (final s in Subdivision.values) {
      subSelect.appendChild(
        make('option', text: s.label)..setAttribute('value', s.name),
      );
    }
  }

  void _buildQuickMeters() {
    for (final code in [
      '4/4',
      '3/4',
      '2/4',
      '5/4',
      '6/8',
      '7/8',
      '9/8',
      '12/8',
    ]) {
      final b = make('button', cls: 'chip', text: code)
        ..setAttribute('type', 'button')
        ..setAttribute('aria-label', 'Time signature $code');
      on(b, 'click', () {
        _setMeter(Meter.tryParse(code)!);
        _say('Time signature ${Meter.tryParse(code)!.label}.');
      });
      quick.appendChild(b);
    }
  }

  // ---- Tempo ----------------------------------------------------------------

  int? _int(String text) => num.tryParse(text.trim())?.round();

  void _nudge(int by) => _setBpm(groove.bpm + by);

  /// One step on press; after a moment, repeats, and after about a second
  /// moves two at a time. Keyboard and assistive-technology clicks (which
  /// have no pointer) still step once each, as before.
  void _holdToRepeat(Element button, int by) {
    int? delay, repeat;
    var steps = 0;
    void stop() {
      if (delay case final id?) clearTimeout(id);
      if (repeat case final id?) clearInterval(id);
      delay = repeat = null;
    }

    button.addEventListener(
      'pointerdown',
      ((Event e) {
        if (e.button != 0) return;
        stop();
        _nudge(by);
        steps = 0;
        delay = setTimeout(
          (() {
            repeat = setInterval(
              (() => _nudge(by * (++steps > 10 ? 2 : 1))).toJS,
              90,
            );
          }).toJS,
          450,
        );
      }).toJS,
    );
    for (final type in ['pointerup', 'pointercancel', 'pointerleave']) {
      button.addEventListener(type, ((JSAny? _) => stop()).toJS);
    }
    // iPhone Safari treats a held finger as the start of a scroll or a
    // long-press gesture and cancels the press part-way through, which
    // stopped the repeat. Claiming the touch stops that; pointer events
    // still arrive, so the tap and hold above work as before.
    button.addEventListenerWith(
      'touchstart',
      ((Event e) => e.preventDefault()).toJS,
      {'passive': false}.jsify()! as JSObject,
    );
    // No long-press menu on phones.
    button.addEventListener(
      'contextmenu',
      ((Event e) => e.preventDefault()).toJS,
    );
    button.addEventListener(
      'click',
      ((Event e) {
        if (e.detail == 0) _nudge(by);
      }).toJS,
    );
  }

  void _setBpm(num value, {bool keepTyping = false}) {
    groove.bpm = clampBpm(value);
    seq.retempo();
    _showTempo(keepTyping: keepTyping);
    if (!_running) _showSpeedProgress();
    _save();
  }

  void _showTempo({bool keepTyping = false}) {
    final bpm = groove.bpm;
    _shownBpm = bpm;
    bpmRange.value = '$bpm';
    if (!keepTyping) bpmInput.value = '$bpm';
    tempoWord.textContent = tempoMarking(bpm);
    tempoMeaningEl.textContent = tempoMeaning(bpm);
    final (lo, hi) = tempoRange(bpm);
    tempoRangeEl.textContent = '$lo–$hi BPM';
    // The mark buttons show where they'll go.
    final prev = previousMark(bpm), next = nextMark(bpm);
    markPrev
      ..textContent = '‹ $prev'
      ..setAttribute('aria-label', 'Previous classic metronome mark: $prev BPM')
      ..disabled = prev == bpm;
    markNext
      ..textContent = '$next ›'
      ..setAttribute('aria-label', 'Next classic metronome mark: $next BPM')
      ..disabled = next == bpm;
    quickBpm.textContent = '$bpm';
    final unit = groove.dottedBeat && groove.meter.isCompound
        ? 'dotted quarter'
        : switch (groove.meter.unit) {
            2 => 'half note',
            4 => 'quarter note',
            8 => 'eighth note',
            _ => 'sixteenth note',
          };
    tempoUnit.textContent = 'Beats per minute, counting each $unit';
  }

  void _tap() {
    final tempo = _taps.tap(performance.now());
    if (_tapTimer case final id?) clearTimeout(id);
    if (tempo == null) {
      _say('Tap again in time with the beat.');
      return;
    }
    _setBpm(tempo);
    // Announce once the tapping settles, not on every tap.
    _tapTimer = setTimeout(
      (() => _say('Tempo set to ${groove.bpm} BPM.')).toJS,
      900,
    );
  }

  // ---- Meter and accents ----------------------------------------------------------

  void _meterFromSelects() {
    final beats = _int(beatsSelect.value) ?? 4;
    final unit = _int(unitSelect.value) ?? 4;
    _setMeter(Meter(beats, unit));
  }

  void _setMeter(Meter m) {
    groove.setMeter(m);
    _showMeter();
    _buildGrid();
    _showTempo();
    _save();
  }

  void _showMeter() {
    final m = groove.meter;
    beatsSelect.value = '${m.beats}';
    unitSelect.value = '${m.unit}';
    final options = groupings(m.beats, m.unit);
    groupsRow.hidden = options.length < 2;
    groupsSelect.replaceChildren();
    for (final g in options) {
      groupsSelect.appendChild(
        make(
          'option',
          text: g.groups.every((x) => x == 1)
              ? 'Every beat'
              : g.groups.join(' + '),
        )..setAttribute('value', g.code),
      );
    }
    groupsSelect.value = m.code;
    dottedRow.hidden = !m.isCompound;
    dottedBox.checked = groove.dottedBeat;
    for (final chip in _children(quick)) {
      chip.setAttribute(
        'aria-pressed',
        '${chip.textContent == m.name && m.code == Meter.tryParse(m.name)?.code}',
      );
    }
  }

  void _buildGrid() {
    grid.replaceChildren();
    _cells.clear();
    _ticks.clear();
    _litTick = null;
    final starts = groove.meter.groupStarts.toSet();
    final grouped = !groove.meter.groups.every((g) => g == 1);
    for (var i = 0; i < groove.meter.beats; i++) {
      final cell = make('button', cls: 'cell')..setAttribute('type', 'button');
      if (grouped && starts.contains(i) && i > 0)
        cell.classList.add('group-start');
      cell
        ..appendChild(make('span', cls: 'cell-num', text: '${i + 1}'))
        ..appendChild(
          make('span', cls: 'cell-mark')..setAttribute('aria-hidden', 'true'),
        )
        ..appendChild(make('span', cls: 'cell-level'));
      // One small tick per subdivision, lit in time (seen as well as heard).
      final ticks = <Element>[];
      if (groove.sub.perBeat > 1) {
        final row = make('span', cls: 'cell-subs')
          ..setAttribute('aria-hidden', 'true');
        for (var k = 0; k < groove.sub.perBeat; k++) {
          final tick = make('span', cls: k == 0 ? 'tick is-beat' : 'tick');
          row.appendChild(tick);
          ticks.add(tick);
        }
        cell.appendChild(row);
      }
      _ticks.add(ticks);
      final index = i;
      on(cell, 'click', () {
        groove.levels[index] = groove.levels[index].next;
        _paintCell(index);
        _save();
        _say('Beat ${index + 1}: ${groove.levels[index].label}.');
      });
      grid.appendChild(cell);
      _cells.add(cell);
      _paintCell(i);
    }
    _light(null);
  }

  void _paintCell(int i) {
    final level = groove.levels[i];
    final cell = _cells[i];
    for (final l in Level.values) {
      cell.classList.toggle('lv-${l.name}', l == level);
    }
    _children(cell)[2].textContent = level.label;
    cell.setAttribute(
      'aria-label',
      'Beat ${i + 1}, ${level.label}. Press to change.',
    );
  }

  // ---- Subdivision and swing ------------------------------------------------

  void _showSwing() {
    subSelect.value = groove.sub.name;
    swingRow.hidden = !groove.sub.canSwing;
    swingRange.value = '${groove.swing}';
    swingOut.textContent = switch (groove.swing) {
      50 => 'Straight (50%)',
      >= 66 && <= 68 => 'Triplet swing (${groove.swing}%)',
      75 => 'Dotted feel (75%)',
      final s => '$s%',
    };
  }

  // ---- Trainers -------------------------------------------------------------

  void _wireTrainers() {
    final Field speedOn = el('speed-on'),
        step = el('speed-step'),
        every = el('speed-every'),
        target = el('speed-target');
    final Field gapOn = el('gap-on'),
        play = el('gap-play'),
        mute = el('gap-mute');
    void read() {
      speed
        ..enabled = speedOn.checked
        ..step = (_int(step.value) ?? 4).clamp(-50, 50)
        ..everyBars = (_int(every.value) ?? 4).clamp(1, 64)
        ..target = clampBpm(_int(target.value) ?? 140);
      gap
        ..enabled = gapOn.checked
        ..playBars = (_int(play.value) ?? 2).clamp(1, 64)
        ..muteBars = (_int(mute.value) ?? 2).clamp(1, 64);
      seq.retempo();
      _showSpeedProgress();
    }

    for (final f in [speedOn, step, every, target, gapOn, play, mute]) {
      on(f, 'change', read);
    }
    read();
  }

  /// "Speed trainer: 104 → 140 BPM · next +4 in 2 bars" while playing;
  /// before a run, the same line counted from the current tempo.
  void _showSpeedProgress([Click? click]) {
    speedProgress.hidden = !speed.enabled;
    if (!speed.enabled) return;
    final bar = click == null ? 0 : math.max(0, click.bar - seq.startBar);
    speedProgress.textContent = speed.progress(
      click == null ? groove.bpm : seq.startBpm,
      bar,
    );
  }

  // ---- Presets ----------------------------------------------------------------

  void _wirePresets() {
    _presets = decodePresets(loadText(_presetsKey));
    el<Element>('preset-form').addEventListener(
      'submit',
      ((Event e) {
        e.preventDefault();
        _savePreset();
      }).toJS,
    );
    on(undoButton, 'click', _undoDelete);
    _showSweetSpots();
    _showPresets();
  }

  void _savePreset() {
    var name = Preset.cleanName(presetName.value);
    if (name.isEmpty) {
      name = '${groove.bpm} BPM ${groove.meter.label}';
    }
    final replacing = _presets.any(
      (p) => p.name.toLowerCase() == name.toLowerCase(),
    );
    _presets = upsert(_presets, Preset.of(name, groove, sound: feel));
    saveText(_presetsKey, encodePresets(_presets));
    presetName.value = '';
    _showPresets();
    _say(replacing ? 'Updated “$name”.' : 'Saved “$name”.');
  }

  void _showPresets() {
    myList.replaceChildren();
    for (final p in _presets) {
      myList.appendChild(_presetRow(p));
    }
    myEmpty.hidden = _presets.isNotEmpty;
  }

  /// Deletes at once, but offers Undo for a few seconds.
  void _delete(Preset p) {
    final index = _presets.indexWhere((q) => q.name == p.name);
    if (index < 0) return;
    _presets = [..._presets]..removeAt(index);
    saveText(_presetsKey, encodePresets(_presets));
    _showPresets();
    _lastDeleted = (index, p);
    undoText.textContent = 'Deleted “${p.name}”.';
    undoBar.hidden = false;
    undoButton.focus();
    _say('Deleted “${p.name}”. Press Undo to bring it back.');
    if (_undoTimer case final id?) clearTimeout(id);
    _undoTimer = setTimeout(_hideUndo.toJS, 10000);
  }

  void _undoDelete() {
    final last = _lastDeleted;
    if (last == null) return;
    final (index, p) = last;
    _presets = [..._presets]..insert(math.min(index, _presets.length), p);
    saveText(_presetsKey, encodePresets(_presets));
    _showPresets();
    _hideUndo();
    _say('Restored “${p.name}”.');
  }

  void _hideUndo() {
    _lastDeleted = null;
    if (_undoTimer case final id?) clearTimeout(id);
    _undoTimer = null;
    // Don't strand keyboard focus on a button that's about to vanish.
    if (document.activeElement == undoButton) presetName.focus();
    undoBar.hidden = true;
  }

  /// Sweet spots, grouped by family in folding sections, then their sources.
  /// Built only from the fixed list in presets.dart.
  void _showSweetSpots() {
    final spots = sweetSpots();
    for (final family in SpotFamily.values) {
      final group = make('details', cls: 'spot-group');
      if (family == SpotFamily.values.first) group.setAttribute('open', '');
      group.appendChild(make('summary', text: family.label));
      final list = make('ul', cls: 'presets');
      for (final s in spots.where((s) => s.family == family)) {
        list.appendChild(
          _presetRow(s.preset, starter: true, summary: s.summary),
        );
      }
      group.appendChild(list);
      starterList.appendChild(group);
    }
    final sources = make('details', cls: 'spot-group');
    sources.appendChild(make('summary', text: 'Sources and how to read them'));
    sources.appendChild(
      make(
        'p',
        cls: 'hint',
        text:
            'Ranges are quoted from these pages as of 9 December 2026. The '
            'Tempo article says its Italian marks are very rough and vary '
            'widely between composers and works, and some sources disagree '
            'on other styles too, so treat each one as a starting point. '
            '“Examples” means the source gives the tempos of example grooves '
            'rather than a range. Rock, pop, ballads, contemporary R&B, bossa '
            'nova, reggae, ska, cumbia, songo, cha-cha-chá and reggaeton are '
            'left out until a source states a tempo for them.',
      ),
    );
    final seen = <String>{};
    final links = make('ul', cls: 'spot-sources');
    for (final src in [
      for (final s in spots) ...[s.source, ?s.also],
    ]) {
      if (!seen.add(src.url)) continue;
      final a = make('a', text: src.title)..setAttribute('href', src.url);
      links.appendChild(make('li')..appendChild(a));
    }
    sources.appendChild(links);
    starterList.appendChild(sources);
  }

  Element _presetRow(Preset p, {bool starter = false, String? summary}) {
    final row = make('li', cls: 'preset');
    final load = make('button', cls: 'preset-load')
      ..setAttribute('type', 'button')
      ..appendChild(make('span', cls: 'preset-name', text: p.name))
      ..appendChild(
        make('span', cls: 'preset-sum', text: summary ?? p.summary),
      );
    on(load, 'click', () {
      p.applyTo(groove);
      if (p.sound case final s?) _setFeel(s);
      seq.retempo();
      _showAll();
      _save();
      _say('Loaded “${p.name}”: ${p.summary}.');
    });
    row.appendChild(load);
    if (!starter) {
      final del = make('button', cls: 'preset-del', text: '×')
        ..setAttribute('type', 'button')
        ..setAttribute('aria-label', 'Delete “${p.name}”');
      on(del, 'click', () => _delete(p));
      row.appendChild(del);
    }
    return row;
  }

  // ---- Remembering settings ---------------------------------------------------

  void _restore() {
    final last = decodePresets(loadText(_lastKey));
    if (last.isNotEmpty) last.first.applyTo(groove);
    try {
      final prefs = jsonDecode(loadText(_prefsKey) ?? '{}');
      if (prefs is Map) {
        feel = prefs['feel'] is Map
            ? SoundFeel.fromJson(prefs['feel'])
            : SoundFeel.fromJson({'kit': prefs['sound']});
        if (prefs['volume'] case final num v) volume = v.clamp(0, 1).toDouble();
        if (prefs['subVolume'] case final num v)
          subVolume = v.clamp(0, 1).toDouble();
        haptics = prefs['haptics'] == true;
        bigFlash = prefs['bigFlash'] == true;
        if (prefs['countIn'] case final int n) countIn = n.clamp(0, 2);
        openIds = openFolds(prefs['open']);
      }
    } on FormatException {
      // Ignore unreadable preferences.
    }
  }

  void _save() =>
      saveText(_lastKey, encodePresets([Preset.of('last', groove)]));

  void _savePrefs() => saveText(
    _prefsKey,
    jsonEncode({
      'feel': feel.toJson(),
      'volume': volume,
      'subVolume': subVolume,
      'haptics': haptics,
      'bigFlash': bigFlash,
      'countIn': countIn,
      'open': [
        for (final id in foldIds)
          if (el<Element>(id).getAttribute('open') != null) id,
      ],
    }),
  );

  void _showAll() {
    _showMeter();
    _buildGrid();
    _showSwing();
    _showTempo();
    _showFeel();
    volumeRange.value = '${(volume * 100).round()}';
    subVolumeRange.value = '${(subVolume * 100).round()}';
    vibrateBox.checked = haptics;
    bigFlashBox.checked = bigFlash;
    countInSelect.value = '$countIn';
    for (final id in openIds) {
      el<Element>(id).setAttribute('open', '');
    }
  }

  // ---- Keyboard -----------------------------------------------------------------

  void _wireKeys() {
    document.addEventListener(
      'keydown',
      ((KeyEvent e) {
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        final target = e.target;
        final tag = target?.tagName ?? '';
        final type = tag == 'INPUT'
            ? ((target?.getAttribute('type')) ?? 'text').toLowerCase()
            : '';
        final typing =
            tag == 'SELECT' ||
            tag == 'TEXTAREA' ||
            (tag == 'INPUT' && type != 'range');
        // Space starts and stops from anywhere, like a transport, except while
        // typing, on a tick box (Space ticks it) or on a section heading (Space
        // opens it). Buttons still press with
        // Enter. Holding Space doesn't flutter it on and off.
        final spaceIsTheControl =
            typing ||
            type == 'checkbox' ||
            type == 'radio' ||
            tag == 'SUMMARY';
        switch (e.key) {
          case ' ' when !spaceIsTheControl:
            e.preventDefault();
            if (!e.repeat) toggle();
          case 'Escape' when _running:
            _stop();
          case 'ArrowUp' when !typing:
            e.preventDefault();
            e.shiftKey ? _setBpm(nextMark(groove.bpm)) : _nudge(1);
            _sayLater('${groove.bpm} BPM');
          case 'ArrowDown' when !typing:
            e.preventDefault();
            e.shiftKey ? _setBpm(previousMark(groove.bpm)) : _nudge(-1);
            _sayLater('${groove.bpm} BPM');
          case 't' || 'T' when !typing && !e.repeat:
            _tap();
        }
      }).toJS,
    );
  }

  // ---- Playing ------------------------------------------------------------------

  void toggle() => _running ? _stop() : _start();

  void _start() {
    final ctx = _ctx ??= AudioContext();
    playThroughSilentMode();
    ctx.resume();
    _out = ctx.createGain()..connect(ctx.destination);
    _out!.gain.value = volume;
    _running = true;
    seq
      ..countInBars = countIn
      ..reset();
    _queue.clear();
    _pending = null;
    _offset = ctx.currentTime + 0.08;
    _tick();
    _timer = setInterval(_tickJs, 25);
    _frame = requestAnimationFrame(_drawJs);
    _showRunning(true);
    _wake.acquire();
    _say(
      countIn > 0
          ? 'Counting in $countIn bar${countIn == 1 ? '' : 's'}, then playing at ${groove.bpm} BPM, ${groove.meter.label}.'
          : 'Playing at ${groove.bpm} BPM, ${groove.meter.label}.',
    );
  }

  void _stop() {
    _running = false;
    if (_timer case final id?) clearInterval(id);
    if (_frame case final id?) cancelAnimationFrame(id);
    // Cutting the output silences clicks already scheduled ahead.
    _out?.disconnect();
    _out = null;
    _ctx?.suspend();
    _queue.clear();
    _wake.release();
    final reached = groove.bpm;
    // Go back to where a speed run started.
    if (speed.enabled) groove.bpm = seq.startBpm;
    _light(null);
    _showRunning(false);
    _showTempo();
    _showSpeedProgress();
    _say(speed.enabled ? 'Stopped. You reached $reached BPM.' : 'Stopped.');
  }

  void _showRunning(bool running) {
    for (final button in [startButton, quickStart]) {
      button
        ..textContent = running ? 'Stop' : 'Start'
        ..setAttribute('aria-pressed', '$running')
        ..classList.toggle('is-running', running);
    }
  }

  /// Hides the quick controls while the main Start button is on screen, so
  /// there's never a second Start in view.
  void updateTransport() {
    final r = startButton.getBoundingClientRect();
    final onScreen = r.bottom > 0 && r.top < viewportHeight;
    if (transport.hidden == onScreen) return;
    transport.hidden = onScreen;
    final body = (document as JSObject)['body'] as Element;
    body.classList.toggle('has-transport', !onScreen);
  }

  void _tick() {
    final ctx = _ctx, out = _out;
    if (!_running || ctx == null || out == null) return;
    // Timers slow down in background tabs, so look further ahead there.
    final ahead = document.hidden ? 1.5 : 0.12;
    while (true) {
      final click = _pending ?? seq.next();
      var at = _offset + click.at;
      // After a stall, skip forward instead of firing a burst of late clicks.
      if (at < ctx.currentTime) {
        _offset += ctx.currentTime + 0.05 - at;
        at = _offset + click.at;
      }
      if (at >= ctx.currentTime + ahead) {
        _pending = click;
        break;
      }
      _pending = null;
      _play(ctx, out, click.voice, at);
      _queue.add((at, click));
    }
    while (_queue.length > 128) {
      _queue.removeAt(0);
    }
  }

  // ---- Sounds -------------------------------------------------------------------

  /// Non-classic kits are designed quieter (the Lab plays them straight to
  /// the speakers); this brings them near the classic clicks' loudness.
  static const _kitMakeup = 1.25;

  void _preview() {
    if (!hasAudio) return;
    final ctx = _ctx ??= AudioContext();
    playThroughSilentMode();
    ctx.resume();
    final out = ctx.createGain()..connect(ctx.destination);
    out.gain.value = volume;
    final t = ctx.currentTime + 0.05;
    const bar = [Voice.accent, Voice.normal, Voice.ghost, Voice.normal];
    for (var i = 0; i < bar.length; i++) {
      _play(ctx, out, bar[i], t + i * 0.3);
      _play(ctx, out, Voice.sub, t + i * 0.3 + 0.15);
    }
  }

  void _play(AudioContext ctx, AudioNode out, Voice voice, double at) {
    final role = switch (voice) {
      Voice.accent => Role.accent,
      Voice.normal => Role.normal,
      Voice.ghost => Role.ghost,
      Voice.sub => Role.sub,
      Voice.silent => null,
    };
    if (role == null) return;
    final kit = role == Role.sub ? feel.subdivisionKit : feel.mainKit;
    final gain =
        (role == Role.sub ? subVolume / 0.6 : 1.0) *
        (kit.classic ? 1.0 : _kitMakeup);
    _player.hit(ctx, out, kit, role, at, feel, gain: gain);
  }

  // ---- Sound and feel controls ------------------------------------------------

  void _fillKitMenus() {
    subSoundSelect.replaceChildren();
    subSoundSelect.appendChild(
      make('option', text: 'Same as the beat')..setAttribute('value', ''),
    );
    soundSelect.replaceChildren();
    for (final family in Family.values) {
      Element group() => make('optgroup')..setAttribute('label', family.label);
      final main = group(), sub = group();
      for (final k in kits.where((k) => k.family == family)) {
        main.appendChild(
          make('option', text: k.name)..setAttribute('value', k.id),
        );
        sub.appendChild(
          make('option', text: k.name)..setAttribute('value', k.id),
        );
      }
      soundSelect.appendChild(main);
      subSoundSelect.appendChild(sub);
    }
  }

  void _setFeel(SoundFeel next) {
    feel = next;
    _showFeel();
    _savePrefs();
  }

  void _showFeel() {
    soundSelect.value = feel.kit;
    subSoundSelect.value = feel.subKit;
    accentRange.value = '${feel.accent}';
    toneRange.value = '${feel.tone}';
    pitchRange.value = '${feel.pitch}';
    lengthRange.value = '${feel.length}';
    comfortBox.checked = feel.comfort;
    accentOut.textContent = feel.accent == 50
        ? 'As designed'
        : feel.accent < 50
        ? 'Softer (${feel.accent})'
        : 'Stronger (${feel.accent})';
    toneOut.textContent = feel.tone == 0
        ? 'Neutral'
        : feel.tone < 0
        ? 'Darker (${feel.tone})'
        : 'Brighter (+${feel.tone})';
    pitchOut.textContent = feel.pitch == 0
        ? 'As designed'
        : '${feel.pitch > 0 ? '+' : '−'}${feel.pitch.abs()} semitone${feel.pitch.abs() == 1 ? '' : 's'}';
    lengthOut.textContent = feel.length == 100
        ? 'As designed'
        : feel.length < 100
        ? 'Shorter (${feel.length}%)'
        : 'Longer (${feel.length}%)';
    // Screen readers speak the same words as the visible value.
    for (final (range, out) in [
      (accentRange, accentOut),
      (toneRange, toneOut),
      (pitchRange, pitchOut),
      (lengthRange, lengthOut),
    ]) {
      range.setAttribute('aria-valuetext', out.textContent);
    }
    final notes = [
      if (feel.mainKit.note.isNotEmpty) feel.mainKit.note,
      if (feel.comfort && feel.mainKit.comfortNote.isNotEmpty)
        '${feel.mainKit.comfortNote} Turn the filter off to hear it full.',
      if (feel.mainKit.classic)
        'Classic clicks are never changed by the comfort filter.',
    ];
    kitNote.textContent = notes.join(' ');
    kitNote.hidden = notes.isEmpty;
  }

  // ---- Visuals ------------------------------------------------------------------

  void _draw(double _) {
    final ctx = _ctx;
    if (!_running || ctx == null) return;
    Click? due, latest;
    while (_queue.isNotEmpty && _queue.first.$1 <= ctx.currentTime) {
      final click = _queue.removeAt(0).$2;
      latest = click;
      if (click.sub == 0) due = click;
    }
    if (due != null) _light(due);
    if (latest != null) _lightTick(latest);
    _frame = requestAnimationFrame(_drawJs);
  }

  /// Lights one beat (or none) and writes where we are in words.
  void _light(Click? click) {
    final cell = click?.cell ?? -1;
    if (click == null) {
      for (final c in _cells) {
        c.classList.toggle('is-on', false);
      }
      _lightTick(null);
      flash.className = 'flash';
      position.textContent = 'Not playing';
      return;
    }
    // The grid shows the groove, so it stays dark during the count-in.
    for (var i = 0; i < _cells.length; i++) {
      _cells[i].classList.toggle('is-on', !click.countIn && i == cell);
    }
    final silentBar = !click.countIn && gap.isMuted(click.bar);
    position.textContent = click.countIn
        ? 'Count-in · ${click.count} of ${click.countOf}'
        : silentBar
        ? 'Bar ${click.bar + 1} · silent: keep the time going'
        : 'Bar ${click.bar + 1} · Beat ${cell + 1} of ${groove.meter.beats}';
    final kind = switch (click.voice) {
      Voice.accent => 'is-accent',
      Voice.normal || Voice.sub => 'is-normal',
      Voice.ghost => 'is-ghost',
      Voice.silent => 'is-silent',
    };
    flash.className =
        'flash $kind${bigFlash && click.voice != Voice.silent ? ' is-big' : ''}';
    if (_flashTimer case final id?) clearTimeout(id);
    _flashTimer = setTimeout((() => flash.classList.add('is-fading')).toJS, 90);
    if (haptics && click.voice != Voice.silent) {
      vibrate(click.voice == Voice.accent ? 45 : 20);
    }
    if (speed.enabled && click.cell == 0 && !click.countIn) {
      _showSpeedProgress(click);
    }
    // The speed trainer moves the tempo; follow it unless someone is typing.
    if (click.bpm != _shownBpm && document.activeElement != bpmInput) {
      _showTempo();
    }
  }

  /// Lights the subdivision tick for this click (none during the count-in).
  void _lightTick(Click? click) {
    _litTick?.classList.remove('is-on');
    _litTick = null;
    if (click == null || click.countIn) return;
    if (click.cell >= _ticks.length) return;
    final ticks = _ticks[click.cell];
    if (click.sub >= ticks.length) return;
    _litTick = ticks[click.sub]..classList.add('is-on');
  }

  // ---- Announcements ------------------------------------------------------------

  void _say(String message) => status.textContent = message;

  void _sayLater(String message) {
    if (_sayTimer case final id?) clearTimeout(id);
    _sayTimer = setTimeout((() => _say(message)).toJS, 600);
  }
}

List<Element> _children(Element e) {
  final list = (e as JSObject)['children'] as JSObject;
  final n = (list['length'] as JSNumber).toDartInt;
  return [
    for (var i = 0; i < n; i++) list.callMethod<Element>('item'.toJS, i.toJS),
  ];
}

/// The groupings offered for a meter: the default first, then other ways to
/// split it into twos and threes, then one per beat.
List<Meter> groupings(int beats, int unit) {
  final plain = Meter(beats, unit, List.filled(beats, 1));
  if (unit < 8 || beats < 4) return [Meter(beats, unit)];
  final out = <String>{};
  void build(int left, List<int> acc) {
    if (out.length >= 12) return;
    if (left == 0) {
      out.add(acc.join('+'));
      return;
    }
    for (final g in [2, 3]) {
      if (g <= left && left - g != 1) build(left - g, [...acc, g]);
    }
  }

  build(beats, []);
  final first = Meter(beats, unit);
  return [
    first,
    for (final code in out)
      if (code != first.groups.join('+'))
        Meter(beats, unit, [for (final s in code.split('+')) int.parse(s)]),
    plain,
  ];
}
