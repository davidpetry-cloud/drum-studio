// Plays one hit of a sound kit (dart/lib/kits.dart) through Web Audio.
// Shared by the Metronome (metronome.dart) and the Lab (kits_js.dart), so
// both pages make exactly the same sounds.
import 'dart:js_interop';
import 'dart:math' as math;

import 'package:drum_studio/kits.dart';

import 'dom.dart';

class KitPlayer {
  AudioBuffer? _noise;
  AudioContext? _noiseFor;

  /// Plays [role] from [kit] at time [at] into [out]. [gain] scales the whole
  /// hit; the comfort filter (two low-pass stages, 24 dB an octave above
  /// 1.2 kHz) is added when [feel] asks for it, except for classic clicks and
  /// kits that filter themselves.
  void hit(
    AudioContext ctx,
    AudioNode out,
    Kit kit,
    Role role,
    double at,
    SoundFeel feel, {
    double gain = 1,
  }) {
    final level = gain * (role == Role.accent ? feel.accentRatio : 1);
    _play(
      ctx,
      out,
      kit.layersFor(role),
      at,
      feel,
      level: level,
      comfort: feel.comfort && !kit.classic,
      selfFiltered: kit.selfFiltered,
    );
  }

  /// Plays one Phrase-builder [stroke] at [level] (accent, normal or ghost).
  /// Strokes are never classic clicks, so the comfort filter applies when
  /// [feel] asks for it.
  void stroke(
    AudioContext ctx,
    AudioNode out,
    Stroke stroke,
    Role level,
    double at,
    SoundFeel feel,
  ) {
    final layers = strokeLayers(stroke, level);
    if (layers == null) return;
    _play(
      ctx,
      out,
      layers,
      at,
      feel,
      level: 1,
      comfort: feel.comfort,
      selfFiltered: false,
    );
  }

  void _play(
    AudioContext ctx,
    AudioNode out,
    List<Layer> layers,
    double at,
    SoundFeel feel, {
    required double level,
    required bool comfort,
    required bool selfFiltered,
  }) {
    if (level < 0.005) return;
    final input = ctx.createGain();
    input.gain.value = level;
    AudioNode tail = input;
    if (feel.tone != 0) {
      final shelf = ctx.createBiquadFilter()..type = 'highshelf';
      shelf.frequency.value = 1000;
      shelf.gain.value = feel.shelfDb;
      tail = tail.connect(shelf);
    }
    if (comfort && !selfFiltered) {
      for (var i = 0; i < 2; i++) {
        final lp = ctx.createBiquadFilter()..type = 'lowpass';
        lp.frequency.value = 1200;
        lp.Q.value = 0.5;
        tail = tail.connect(lp);
      }
    }
    tail.connect(out);
    final p = feel.pitchRatio, len = feel.lengthRatio;
    final nyquist = ctx.sampleRate / 2 - 100;
    double hz(double f) => math.min(f * p, nyquist);
    for (final layer in layers) {
      switch (layer) {
        case final Tone t:
          _tone(ctx, input, comfort ? (t.soft ?? t) : t, at, hz, len);
        case final Noise n:
          _noiseHit(ctx, input, comfort ? (n.soft ?? n) : n, at, hz, len);
      }
    }
  }

  void _envelope(AudioParam g, Layer l, double at, double end) {
    if (l.attack > 0) {
      g
        ..setValueAtTime(0, at)
        ..linearRampToValueAtTime(l.gain, at + l.attack);
    } else {
      g.setValueAtTime(l.gain, at);
    }
    g.exponentialRampToValueAtTime(0.0001, end);
  }

  void _tone(
    AudioContext ctx,
    AudioNode out,
    Tone t,
    double at,
    double Function(double) hz,
    double len,
  ) {
    final end = at + t.decay * len;
    final osc = ctx.createOscillator()..type = t.wave;
    osc.frequency
      ..setValueAtTime(hz(t.fromHz), at)
      ..exponentialRampToValueAtTime(hz(t.hz), at + t.sweep);
    if (t.bend > 0) {
      osc.frequency.exponentialRampToValueAtTime(
        hz(t.hz * t.bend),
        at + t.sweep + t.decay * len * 0.7,
      );
    }
    final env = ctx.createGain();
    _envelope(env.gain, t, at, end);
    AudioNode src = osc;
    if (t.filter case final type?) {
      final f = ctx.createBiquadFilter()..type = type;
      f.frequency.value = hz(t.filterHz);
      f.Q.value = t.filterQ;
      src = src.connect(f);
    }
    src.connect(env).connect(out);
    osc
      ..start(at)
      ..stop(end + 0.02);
  }

  void _noiseHit(
    AudioContext ctx,
    AudioNode out,
    Noise n,
    double at,
    double Function(double) hz,
    double len,
  ) {
    final end = at + n.decay * len;
    final src = ctx.createBufferSource()..buffer = _buffer(ctx);
    final f = ctx.createBiquadFilter()..type = n.filter;
    f.frequency.value = hz(n.hz);
    f.Q.value = n.q;
    final env = ctx.createGain();
    _envelope(env.gain, n, at, end);
    src.connect(f).connect(env).connect(out);
    src
      ..start(at)
      ..stop(end + 0.02);
  }

  /// Half a second of white noise, made once per audio context.
  AudioBuffer _buffer(AudioContext ctx) {
    if (_noise case final b? when identical(_noiseFor, ctx)) return b;
    final length = (ctx.sampleRate * 0.5).round();
    final buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    final data = buffer.getChannelData(0).toDart;
    final rnd = math.Random(7);
    for (var i = 0; i < length; i++) {
      data[i] = rnd.nextDouble() * 2 - 1;
    }
    _noiseFor = ctx;
    return _noise = buffer;
  }
}
