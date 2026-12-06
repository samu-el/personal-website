---
title: 'Tuna'
blurb: 'A music practice app: tuner for any instrument (kirar qenet included), metronome with grooves, an 88-key piano, and falling-notes practice that listens to you play.'
period: '2026'
weight: 91
kind: 'Product'
role: 'Sole author'
status: 'Live'
stack: ['TypeScript', 'React', 'Vite', 'Web Audio', 'Tone.js', 'IndexedDB', 'Capacitor']
tags: ['Music', 'Audio', 'PWA']
repoPrivate: true
demo: 'https://tuna.smr.et'
featured: true
stats:
  - { label: 'Tools', value: 'Tuner, metronome, piano' }
  - { label: 'Instruments', value: 'Guitar to kirar' }
  - { label: 'Data', value: 'On device' }
---

Practice tools for any instrument, with the kirar and Ethiopian qenet treated as first-class.

## What it is

The tuner works for chromatic play or a chosen tuning: guitar, bass, ukulele, the violin family,
mandolin, banjo and the kirar in tizita, bati, ambassel and anchihoye, stored as cents from a root
so any key works. It has needle, strobe and chord views, an ear mode, and tunings you edit and save.

The metronome runs from 20 to 300 BPM with accents, subdivisions, a speed trainer and drum grooves,
from rock and bossa to kebero sketches. The piano has 88 keys with sampled sound, sustain, computer
and MIDI keyboards, and one-tap recording to a MIDI file.

Practice is falling notes over the library or any imported MIDI or MusicXML file: wait mode or flow
mode, one hand while the app plays the other, slowed down, looped, at four difficulty levels, scored
from MIDI, touch or the microphone. Lessons walk from explanation to a demo to a checked attempt.
Streaks and time practised are kept on the device.

## Stack

- **App**: React in TypeScript on Vite, an installable PWA in English and Amharic.
- **Audio**: Web Audio with a look-ahead scheduler, Tone.js for instruments, and pitch detection
  (MPM) in an AudioWorklet.
- **Storage**: IndexedDB through Dexie, on the device only.
- **Native**: Capacitor shells for Android and iOS.

## Links

- Live: [tuna.smr.et](https://tuna.smr.et)
