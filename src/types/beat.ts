export type LicenseTier = 'MP3' | 'WAV' | 'UNLIMITED';

export interface License {
  tier: LicenseTier;
  name: string;
  price: number;
  blurb: string;
  features: string[];
}

export interface Beat {
  id: string;
  serial: string;
  title: string;
  producer: string;
  genre: string;
  bpm: number;
  key: string;
  /** Full length of the master, e.g. "3:12". Only the demo is streamed. */
  duration: string;
  price: number;
  plays: number;
  cover: string;
  audioUrl: string;
  tags: string[];
  /** Amplitude sequence, one digit (0-9) per waveform bar. */
  waveform: string;
}

export interface CartItem {
  beatId: string;
  tier: LicenseTier;
  price: number;
}