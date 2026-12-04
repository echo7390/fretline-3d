export type NoteTechnique =
  | 'normal'
  | 'hammerOn'
  | 'pullOff'
  | 'palmMute'
  | 'slide'
  | 'bend'
  | 'vibrato'
  | 'harmonic'
  | 'accent';

export interface ChartNote {
  id: string;
  time: number; // seconds
  duration: number; // sustain length in seconds
  string: number; // 0 = Low E (Red), 1 = A (Yellow), 2 = D (Blue), 3 = G (Orange), 4 = B (Green), 5 = High e (Purple)
  fret: number; // 0 = open, 1..24
  slideTo?: number;
  bendAmount?: number; // half-steps (1 = half bend, 2 = full bend)
  technique: NoteTechnique;
  finger?: number; // 1..4
  hitState?: 'pending' | 'hit' | 'missed';
}

export interface ChordNoteEntry {
  string: number;
  fret: number;
  finger?: number;
}

export interface ChordTemplate {
  id: number;
  name: string;
  displayName: string;
  frets: number[]; // length 6 (-1 = muted, 0 = open, >0 = fret)
  fingers: number[]; // length 6 (-1/0 = none, 1..4 = finger)
}

export interface ChartChord {
  id: string;
  time: number;
  duration: number;
  chordId: number;
  name: string;
  notes: ChordNoteEntry[];
  anchorFret: number;
  anchorWidth: number;
  isRepeatGhost?: boolean;
  strumDirection?: 'down' | 'up';
  hitState?: 'pending' | 'hit' | 'missed';
}

export interface ChartAnchor {
  time: number;
  fret: number; // lowest fret of the 4-fret window (1..20)
  width: number; // typically 4
}

export interface ChartPhrase {
  id: number;
  name: string;
  startTime: number;
  endTime: number;
  maxDifficulty: number;
  difficulty: number; // 0..1 normalized for the top phrase bar height
  mastery: number; // 0..1
}

export interface ChartLyric {
  time: number;
  duration: number;
  text: string;
  lineBreak?: boolean;
}

export interface ChartSong {
  id: string;
  title: string;
  artist: string;
  album: string;
  year?: number;
  arrangement: string; // Lead, Rhythm, Bass
  bpm: number;
  duration: number; // total seconds
  tuning: number[]; // 6 semitone offsets from E Standard [0,0,0,0,0,0]
  tuningName: string;
  notes: ChartNote[];
  chords: ChartChord[];
  chordTemplates: ChordTemplate[];
  anchors: ChartAnchor[];
  phrases: ChartPhrase[];
  beats: number[]; // beat timestamps in seconds
  lyrics: ChartLyric[];
  audioBuffer?: AudioBuffer;
  audioSourceInfo?: string;
  isCustomPsarc?: boolean;
}

export interface StringSpec {
  index: number; // 0 = Low E .. 5 = High e
  label: string;
  standardMidi: number; // 40, 45, 50, 55, 59, 64
  colorHex: string;
  colorInt: number;
  emissiveInt: number;
  thickness: number;
}

export const STRING_SPECS: StringSpec[] = [
  {
    index: 0,
    label: 'E',
    standardMidi: 40, // E2
    colorHex: '#ff2b2b',
    colorInt: 0xff2b2b,
    emissiveInt: 0xd91414,
    thickness: 0.036,
  },
  {
    index: 1,
    label: 'A',
    standardMidi: 45, // A2
    colorHex: '#ffd400',
    colorInt: 0xffd400,
    emissiveInt: 0xd4a800,
    thickness: 0.031,
  },
  {
    index: 2,
    label: 'D',
    standardMidi: 50, // D3
    colorHex: '#1d8fff',
    colorInt: 0x1d8fff,
    emissiveInt: 0x0b66d4,
    thickness: 0.027,
  },
  {
    index: 3,
    label: 'G',
    standardMidi: 55, // G3
    colorHex: '#ff7b00',
    colorInt: 0xff7b00,
    emissiveInt: 0xd15800,
    thickness: 0.023,
  },
  {
    index: 4,
    label: 'B',
    standardMidi: 59, // B3
    colorHex: '#24e63a',
    colorInt: 0x24e63a,
    emissiveInt: 0x12b824,
    thickness: 0.019,
  },
  {
    index: 5,
    label: 'e',
    standardMidi: 64, // E4
    colorHex: '#c842ff',
    colorInt: 0xc842ff,
    emissiveInt: 0x991ad6,
    thickness: 0.016,
  },
];

export interface PitchDetectionFrame {
  active: boolean;
  frequency: number | null;
  midi: number | null;
  noteName: string;
  cents: number;
  rms: number;
  clarity: number;
  chroma: Float32Array; // 12 pitch classes C..B
  isOnset: boolean;
}

export interface HitFeedbackEvent {
  id: number;
  time: number;
  judgment: 'PERFECT' | 'GOOD' | 'MISS';
  stringIndex: number;
  fret: number;
  label?: string;
}

export interface GameStats {
  score: number;
  streak: number;
  bestStreak: number;
  multiplier: number;
  hits: number;
  misses: number;
  totalNotes: number;
  accuracy: number;
  lastJudgment: 'PERFECT' | 'GOOD' | 'MISS' | null;
}

export interface CameraSettings {
  camDistance: number; // Z distance 4.5..16
  camHeight: number; // Y height 1.5..7.5
  camPitchOffset: number; // lookAt Y -3.0..1.5
  camLookZ: number; // lookAt Z -30..-6
  camSideOffset: number; // X offset -2.5..3.5
  camAutoZoom: boolean;
}

export interface GameSettings extends CameraSettings {
  invertStrings: boolean;
  disableReflections: boolean;
  highwaySpeed: number; // 0.7..1.6
  playbackSpeed: number; // 0.5..1.0
  backingVolume: number; // 0..1
  guideVolume: number; // 0..1
  micMonitor: boolean;
  micOverdrive: boolean;
  micGain: number; // 0.5..5.0
  noiseGate: number; // 0.002..0.08
  pitchToleranceCents: number; // 35..80
  keyboardFallback: boolean;
  fretboardOpacity: number; // 0.15..1, only the fretboard surface (the neck itself stays solid)
}
