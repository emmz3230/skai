import React from 'react';
import { Link } from 'react-router-dom';
import { LoaderIcon, PauseIcon, PlayIcon } from 'lucide-react';
import { Beat } from '../types/beat';
import { useAudio } from '../contexts/AudioContext';
import { useCart } from '../contexts/CartContext';
import { PREVIEW_SECONDS } from '../data/beats';
import { formatPrice } from '../utils/currency';
import { formatSeconds } from '../utils/time';
import { Waveform } from './Waveform';
import { Visualizer } from './Visualizer';

interface BeatCardProps {
  beat: Beat;
  queue?: Beat[];
}

export function BeatCard({ beat, queue }: BeatCardProps) {
  const { currentTrack, isPlaying, isLoading, progress, duration, playTrack, togglePlay } = useAudio();
  const { openLicenseModal, items } = useCart();

  const active = currentTrack?.id === beat.id;
  const playing = active && isPlaying;
  const licensed = items.some((item) => item.beatId === beat.id);

  const handleToggle = () => {
    if (active) {
      togglePlay(beat);
      return;
    }
    playTrack(beat, queue);
  };

  return (
    <article className="group flex flex-col border border-line bg-white transition-colors hover:border-black">
      <div className="relative aspect-square overflow-hidden bg-haze">
        <img
          src={beat.cover}
          alt={`${beat.title} cover art`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        
        <span className="absolute left-0 top-0 bg-white px-2 py-1 font-mono text-[10px] tracking-[0.15em]">
          {beat.serial}
        </span>
        <span className="absolute right-0 top-0 bg-black px-2 py-1 font-mono text-[10px] tracking-[0.15em] text-white">
          {beat.genre}
        </span>
        <button
          type="button"
          onClick={handleToggle}
          aria-label={playing ? `Pause ${beat.title}` : `Play ${PREVIEW_SECONDS} second demo of ${beat.title}`}
          className={`absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center transition-colors ${
          playing ? 'bg-signal text-white' : 'bg-white text-black hover:bg-black hover:text-white'}`
          }>
          
          {active && isLoading ?
          <LoaderIcon className="h-4 w-4 animate-spin" strokeWidth={2} /> :
          playing ?
          <PauseIcon className="h-4 w-4" fill="currentColor" /> :

          <PlayIcon className="h-4 w-4" fill="currentColor" />
          }
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="flex min-w-0 items-center gap-2 font-dot text-lg leading-tight tracking-[0.08em]">
            {playing && <Visualizer active className="text-signal" />}
            <Link to={`/beats/${beat.id}`} className="truncate hover:text-signal">
              {beat.title}
            </Link>
          </h3>
          <span className="shrink-0 font-mono text-[11px] tracking-[0.1em]">{formatPrice(beat.price)}</span>
        </div>

        <div className="mt-4">
          <Waveform
            data={beat.waveform}
            progress={active ? progress / (duration || PREVIEW_SECONDS) * 100 : 0}
            active={active}
            height={32} />
          
          <p className="mt-2 font-mono text-[9px] tracking-[0.2em] text-neutral-400">
            {active ?
            `${formatSeconds(progress)} / ${formatSeconds(PREVIEW_SECONDS)} DEMO` :
            `${PREVIEW_SECONDS}s FREE DEMO`}
          </p>
        </div>

        <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-3 font-mono text-[10px] tracking-[0.12em]">
          <div>
            <dt className="text-neutral-400">BPM</dt>
            <dd>{beat.bpm}</dd>
          </div>
          <div>
            <dt className="text-neutral-400">KEY</dt>
            <dd>{beat.key}</dd>
          </div>
          <div>
            <dt className="text-neutral-400">LENGTH</dt>
            <dd>{beat.duration}</dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={() => openLicenseModal(beat)}
          className="mt-4 border border-black px-3 py-2.5 font-mono text-[10px] tracking-[0.2em] transition-colors hover:bg-black hover:text-white">
          
          {licensed ? 'IN CART · ADD ANOTHER' : 'CHOOSE LICENCE'}
        </button>
      </div>
    </article>);

}