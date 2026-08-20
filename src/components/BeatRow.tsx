import React from 'react';
import { Link } from 'react-router-dom';
import { LoaderIcon, PauseIcon, PlayIcon } from 'lucide-react';
import { Beat } from '../types/beat';
import { useAudio } from '../contexts/AudioContext';
import { useCart } from '../contexts/CartContext';
import { formatPrice } from '../utils/currency';
import { formatSeconds } from '../utils/time';
import { PREVIEW_SECONDS } from '../data/beats';
import { Visualizer } from './Visualizer';

interface BeatRowProps {
  beat: Beat;
  index: number;
  queue: Beat[];
}

export function BeatRow({ beat, index, queue }: BeatRowProps) {
  const { currentTrack, isPlaying, isLoading, progress, togglePlay, playTrack } = useAudio();
  const { openLicenseModal, items } = useCart();

  const active = currentTrack?.id === beat.id;
  const playing = active && isPlaying;
  const loading = active && isLoading;
  const licensed = items.filter((item) => item.beatId === beat.id).length;

  const handleToggle = () => {
    if (active) {
      togglePlay(beat);
      return;
    }
    playTrack(beat, queue);
  };

  return (
    <li
      className={`grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-3 border-b border-line px-3 py-4 transition-colors md:grid-cols-[auto_auto_minmax(0,1fr)_auto_auto_auto] md:px-4 ${
      active ? 'bg-haze' : 'hover:bg-haze/70'}`
      }>
      
      <span className="hidden w-6 font-mono text-[11px] tracking-[0.1em] text-neutral-400 md:block">
        {String(index + 1).padStart(2, '0')}
      </span>

      <div className="relative">
        <img
          src={beat.cover}
          alt={`${beat.title} cover art`}
          className="h-14 w-14 object-cover md:h-12 md:w-12" />
        
        <button
          type="button"
          onClick={handleToggle}
          aria-label={playing ? `Pause ${beat.title}` : `Play ${PREVIEW_SECONDS} second demo of ${beat.title}`}
          className={`absolute inset-0 flex items-center justify-center transition-colors ${
          playing ? 'bg-signal text-white' : 'bg-black/60 text-white opacity-0 hover:opacity-100 focus-visible:opacity-100'} ${
          active ? 'opacity-100' : ''}`}>
          
          {loading ?
          <LoaderIcon className="h-4 w-4 animate-spin" strokeWidth={2} /> :
          playing ?
          <PauseIcon className="h-4 w-4" fill="currentColor" /> :

          <PlayIcon className="h-4 w-4" fill="currentColor" />
          }
        </button>
      </div>

      <div className="min-w-0">
        <div className="flex items-center gap-2">
          {playing && <Visualizer active className="text-signal" />}
          <h3 className="min-w-0 truncate font-mono text-[12px] tracking-[0.12em]">
            <Link to={`/beats/${beat.id}`} className="hover:text-signal">
              {beat.title}
            </Link>
          </h3>
        </div>
        <p className="mt-1 truncate font-mono text-[10px] tracking-[0.15em] text-neutral-400">
          {beat.producer} · {beat.genre}
          {active &&
          <span className="text-signal">
              {' '}
              · {formatSeconds(progress)} / {formatSeconds(PREVIEW_SECONDS)} DEMO
            </span>
          }
        </p>
      </div>

      <div className="col-span-3 flex flex-wrap items-center gap-2 md:col-span-1 md:justify-end">
        {beat.tags.slice(0, 2).map((tag) =>
        <span
          key={tag}
          className="border border-line px-2 py-1 font-mono text-[9px] tracking-[0.18em] text-neutral-500">
          
            {tag}
          </span>
        )}
      </div>

      <span className="hidden whitespace-nowrap font-mono text-[10px] tracking-[0.15em] text-neutral-500 md:block">
        {beat.bpm} BPM | {beat.key}
      </span>

      <button
        type="button"
        onClick={() => openLicenseModal(beat)}
        className="col-start-3 row-start-1 whitespace-nowrap border border-black px-4 py-2.5 font-mono text-[10px] tracking-[0.15em] transition-colors hover:bg-black hover:text-white md:col-start-auto md:row-start-auto">
        
        {licensed > 0 ? `IN CART (${licensed})` : formatPrice(beat.price)}
      </button>
    </li>);

}