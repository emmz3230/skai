import { Beat } from '../types/beat';

/** Length of the free demo preview, in seconds. */
export const PREVIEW_SECONDS = 30;

export const producer = {
  name: 'SKAI',
  tagline: 'ONE PRODUCER. ONE CATALOGUE.',
  base: 'LAGOS → LONDON'
};

export const beats: Beat[] = [
{
  id: 'lagos-nights-01',
  serial: 'STR-001',
  title: 'LAGOS NIGHTS',
  producer: 'SKAI',
  genre: 'AFROBEATS',
  bpm: 104,
  key: 'F MIN',
  duration: '3:12',
  price: 29.99,
  plays: 128400,
  cover: "/72b90b34-f12a-47ba-b597-15629e0e5055.jpg",
  audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  tags: ['AFROBEATS', 'BURNA TYPE', 'DANCE'],
  waveform: '124578965432145789643213578964321456889754321246'
},
{
  id: 'private-school-02',
  serial: 'STR-002',
  title: 'PRIVATE SCHOOL',
  producer: 'SKAI',
  genre: 'AMAPIANO',
  bpm: 112,
  key: 'C# MIN',
  duration: '4:48',
  price: 29.99,
  plays: 96120,
  cover: "/a6341c30-4374-44cb-b1aa-6815a455364c.jpg",
  audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  tags: ['AMAPIANO', 'LOG DRUM', 'SOULFUL'],
  waveform: '345678987654323456789876543212345678998765432345'
},
{
  id: 'monochrome-love-03',
  serial: 'STR-003',
  title: 'MONOCHROME LOVE',
  producer: 'SKAI',
  genre: 'R&B',
  bpm: 92,
  key: 'A MAJ',
  duration: '3:41',
  price: 29.99,
  plays: 214880,
  cover: "/f743bd59-3b37-4585-8d34-70bb74f5ff76.jpg",
  audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  tags: ['R&B', 'BRYSON TYPE', 'LATE NIGHT'],
  waveform: '223456787654321223456787654322334567876543212234'
},
{
  id: 'teardown-04',
  serial: 'STR-004',
  title: 'TEARDOWN',
  producer: 'SKAI',
  genre: 'HIP HOP',
  bpm: 88,
  key: 'G MIN',
  duration: '3:06',
  price: 29.99,
  plays: 74310,
  cover: "/376ca9cb-9ebe-488b-8f6b-7fdefb3b1f7b.jpg",
  audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
  tags: ['HIP HOP', 'BOOM BAP', 'SAMPLE'],
  waveform: '556677889988776655667788998877665566778899887766'
},
{
  id: 'red-light-05',
  serial: 'STR-005',
  title: 'RED LIGHT DISTRICT',
  producer: 'SKAI',
  genre: 'DRILL',
  bpm: 145,
  key: 'G# MIN',
  duration: '3:02',
  price: 29.99,
  plays: 163540,
  cover: "/a6341c30-4374-44cb-b1aa-6815a455364c.jpg",
  audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
  tags: ['DRILL', 'DRAKE TYPE', 'SLIDING 808'],
  waveform: '876543219876543218765432198765432187654321987654'
},
{
  id: 'dot-matrix-06',
  serial: 'STR-006',
  title: 'DOT MATRIX',
  producer: 'SKAI',
  genre: 'AFROBEATS',
  bpm: 98,
  key: 'E MIN',
  duration: '3:22',
  price: 29.99,
  plays: 51290,
  cover: "/72b90b34-f12a-47ba-b597-15629e0e5055.jpg",
  audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
  tags: ['AFROBEATS', 'GUITAR', 'BOUNCE'],
  waveform: '919293949596979891929394959697989192939495969798'
},
{
  id: 'low-light-07',
  serial: 'STR-007',
  title: 'LOW LIGHT MODE',
  producer: 'SKAI',
  genre: 'AMAPIANO',
  bpm: 114,
  key: 'D MIN',
  duration: '5:14',
  price: 29.99,
  plays: 39870,
  cover: "/376ca9cb-9ebe-488b-8f6b-7fdefb3b1f7b.jpg",
  audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
  tags: ['AMAPIANO', 'SOFT PIANO', 'LATE'],
  waveform: '111223344433221112233444332211122334443322111223'
},
{
  id: 'nothing-to-lose-08',
  serial: 'STR-008',
  title: 'NOTHING TO LOSE',
  producer: 'SKAI',
  genre: 'HIP HOP',
  bpm: 96,
  key: 'F# MIN',
  duration: '2:56',
  price: 29.99,
  plays: 88760,
  cover: "/f743bd59-3b37-4585-8d34-70bb74f5ff76.jpg",
  audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
  tags: ['HIP HOP', 'MINIMAL', 'VOCAL CHOP'],
  waveform: '432198765432198765432198765432143219876543219876'
}];


export const genres = ['ALL', 'AFROBEATS', 'AMAPIANO', 'HIP HOP', 'R&B', 'DRILL'];

export const heroImage = "/7933aba9-fd13-44e6-8265-a4966a5a1a2d.jpg";