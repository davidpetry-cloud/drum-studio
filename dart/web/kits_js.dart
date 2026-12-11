// Gives the Lab (js/lab.js) the shared sound kits, as a small global:
//   dsKits.list          the Lab's kits: [{id, name, family, note}]
//   dsKits.play(ctx, destination, kitId, roleLetter, time)
// The Lab keeps every sound soft, so the comfort filter is always on here and
// the classic clicks are left out. Unknown ids or roles play nothing.
import 'dart:js_interop';
import 'dart:js_interop_unsafe';

import 'package:drum_studio/kits.dart';

import 'dom.dart';
import 'sound.dart';

void main() {
  final player = KitPlayer();
  const feel = SoundFeel();
  final list = [
    for (final k in labKits)
      JSObject()
        ..['id'] = k.id.toJS
        ..['name'] = k.name.toJS
        ..['family'] = k.family.label.toJS
        ..['note'] = [
          k.note,
          if (k.comfortNote.isNotEmpty) ...[
            k.comfortNote,
            'The Metronome can play it full.',
          ],
        ].where((t) => t.isNotEmpty).join(' ').toJS,
  ].toJS;
  void play(
    JSObject ctx,
    JSObject dest,
    JSString id,
    JSString letter,
    JSNumber t,
  ) {
    final kit = kitById(id.toDart), role = Role.byLetter(letter.toDart);
    if (kit == null || kit.classic || role == null) return;
    player.hit(
      ctx as AudioContext,
      dest as AudioNode,
      kit,
      role,
      t.toDartDouble,
      feel,
    );
  }

  globalContext['dsKits'] = JSObject()
    ..['list'] = list
    ..['play'] = play.toJS;
}
