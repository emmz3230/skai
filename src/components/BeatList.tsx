import React from 'react';
import { Beat } from '../types/beat';
import { BeatRow } from './BeatRow';

interface BeatListProps {
  beats: Beat[];
  title?: string;
  emptyMessage?: string;
}

export function BeatList({ beats, title, emptyMessage = 'NO BEATS MATCH THESE FILTERS.' }: BeatListProps) {
  if (beats.length === 0) {
    return (
      <div className="border border-line p-16 text-center">
        <p className="font-dot text-2xl tracking-[0.1em]">NOTHING FOUND</p>
        <p className="mt-3 font-mono text-[11px] tracking-[0.15em] text-neutral-500">{emptyMessage}</p>
      </div>);

  }

  return (
    <section aria-label={title ?? 'Beat catalogue'} className="border border-line bg-white">
      <div className="hidden grid-cols-[auto_auto_minmax(0,1fr)_auto_auto_auto] items-center gap-4 border-b border-line bg-haze px-4 py-2 font-mono text-[9px] tracking-[0.2em] text-neutral-400 md:grid">
        <span className="w-6">#</span>
        <span className="w-12">ART</span>
        <span>TITLE</span>
        <span className="justify-self-end">TAGS</span>
        <span>BPM | KEY</span>
        <span className="justify-self-end">LICENCE</span>
      </div>
      <ul>
        {beats.map((beat, index) =>
        <BeatRow key={beat.id} beat={beat} index={index} queue={beats} />
        )}
      </ul>
    </section>);

}