import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeftIcon, CheckIcon, LoaderIcon, PauseIcon, PlayIcon } from 'lucide-react';
import { PREVIEW_SECONDS, beats } from '../data/beats';
import { licenses } from '../data/licenses';
import { useAudio } from '../contexts/AudioContext';
import { useCart } from '../contexts/CartContext';
import { formatPrice } from '../utils/currency';
import { formatSeconds } from '../utils/time';
import { Waveform } from '../components/Waveform';
import { BeatList } from '../components/BeatList';

export function BeatDetail() {
  const { beatId } = useParams<{beatId: string;}>();
  const beat = beats.find((item) => item.id === beatId);
  const { currentTrack, isPlaying, isLoading, progress, duration, seek, togglePlay, playTrack } =
  useAudio();
  const { openLicenseModal, addToCart, hasLicense } = useCart();

  if (!beat) {
    return (
      <main className="mx-auto flex max-w-[1440px] flex-col items-start px-4 py-24 md:px-8">
        <h1 className="font-dot text-4xl tracking-[0.1em]">BEAT NOT FOUND</h1>
        <p className="mt-3 font-mono text-[11px] tracking-[0.15em] text-neutral-500">
          THIS SERIAL IS NO LONGER IN THE CATALOGUE.
        </p>
        <Link
          to="/beats"
          className="mt-8 border border-black px-5 py-3 font-mono text-[10px] tracking-[0.2em] hover:bg-black hover:text-white">
          
          BACK TO CATALOGUE
        </Link>
      </main>);

  }

  const active = currentTrack?.id === beat.id;
  const playing = active && isPlaying;
  const related = beats.filter((item) => item.id !== beat.id && item.genre === beat.genre).slice(0, 4);

  const handleToggle = () => {
    if (active) {
      togglePlay(beat);
      return;
    }
    playTrack(beat, [beat, ...related]);
  };

  return (
    <main className="w-full bg-white pb-24">
      <div className="border-b border-line">
        <div className="mx-auto max-w-[1440px] px-4 py-4 md:px-8">
          <Link
            to="/beats"
            className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-neutral-500 hover:text-black">
            
            <ArrowLeftIcon className="h-3 w-3" />
            BEAT STORE
          </Link>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-12 md:px-8 lg:grid-cols-2">
        <div>
          <div className="relative border border-line bg-haze">
            <img src={beat.cover} alt={`${beat.title} cover art`} className="aspect-square w-full object-cover" />
            <span className="absolute left-0 top-0 bg-white px-3 py-2 font-mono text-[10px] tracking-[0.2em]">
              {beat.serial}
            </span>
          </div>

          <div className="mt-4 border border-line p-4">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={handleToggle}
                aria-label={playing ? `Pause ${beat.title}` : `Play ${PREVIEW_SECONDS} second demo of ${beat.title}`}
                className={`flex h-12 w-12 shrink-0 items-center justify-center text-white transition-colors ${
                playing ? 'bg-signal' : 'bg-black hover:bg-signal'}`
                }>
                
                {active && isLoading ?
                <LoaderIcon className="h-4 w-4 animate-spin" strokeWidth={2} /> :
                playing ?
                <PauseIcon className="h-4 w-4" fill="currentColor" /> :

                <PlayIcon className="h-4 w-4" fill="currentColor" />
                }
              </button>
              <Waveform
                data={beat.waveform}
                progress={active ? progress / (duration || PREVIEW_SECONDS) * 100 : 0}
                active={active}
                height={44}
                onSeek={active ? (percent) => seek(percent / 100 * duration) : undefined} />
              
              <span className="shrink-0 font-mono text-[10px] tracking-[0.15em] text-neutral-400">
                {active ? formatSeconds(progress) : '0:00'} / {formatSeconds(PREVIEW_SECONDS)}
              </span>
            </div>
            <p className="mt-3 border-t border-line pt-3 font-mono text-[10px] tracking-[0.18em] text-neutral-400">
              {PREVIEW_SECONDS} SECOND DEMO · FULL MASTER {beat.duration} ON LICENCE
            </p>
          </div>
        </div>

        <div>
          <p className="font-mono text-[11px] tracking-[0.25em] text-neutral-500">{beat.genre}</p>
          <h1 className="mt-3 font-dot text-4xl leading-tight tracking-[0.06em] md:text-6xl">{beat.title}</h1>
          <p className="mt-3 font-mono text-[11px] tracking-[0.2em]">
            PRODUCED BY <span className="text-signal">{beat.producer}</span>
          </p>

          <dl className="mt-8 grid grid-cols-2 border border-line font-mono text-[11px] tracking-[0.12em] sm:grid-cols-4">
            {[
            { label: 'BPM', value: String(beat.bpm) },
            { label: 'KEY', value: beat.key },
            { label: 'LENGTH', value: beat.duration },
            { label: 'PLAYS', value: beat.plays.toLocaleString() }].
            map((item) =>
            <div key={item.label} className="border-b border-r border-line p-4 last:border-r-0 sm:border-b-0">
                <dt className="text-[10px] text-neutral-400">{item.label}</dt>
                <dd className="mt-2">{item.value}</dd>
              </div>
            )}
          </dl>

          <div className="mt-6 flex flex-wrap gap-2">
            {beat.tags.map((tag) =>
            <span
              key={tag}
              className="border border-line px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-neutral-500">
              
                {tag}
              </span>
            )}
          </div>

          <h2 className="mt-10 font-mono text-[11px] tracking-[0.25em] text-neutral-500">LICENCES</h2>
          <ul className="mt-3 border border-line">
            {licenses.map((license) => {
              const owned = hasLicense(beat.id, license.tier);
              return (
                <li
                  key={license.tier}
                  className="flex items-center gap-4 border-b border-line p-4 last:border-b-0">
                  
                  <div className="min-w-0 flex-1">
                    <p className="font-dot text-lg tracking-[0.1em]">{license.name}</p>
                    <p className="mt-1 font-mono text-[10px] tracking-[0.15em] text-neutral-500">
                      {license.features[0]} · {license.features[1]}
                    </p>
                  </div>
                  <span className="font-mono text-[12px] tracking-[0.1em]">{formatPrice(license.price)}</span>
                  <button
                    type="button"
                    disabled={owned}
                    onClick={() => addToCart(beat, license)}
                    className={`flex items-center gap-1 border px-3 py-2 font-mono text-[10px] tracking-[0.15em] transition-colors ${
                    owned ?
                    'cursor-default border-line text-neutral-400' :
                    'border-black hover:bg-black hover:text-white'}`
                    }>
                    
                    {owned && <CheckIcon className="h-3 w-3" />}
                    {owned ? 'IN CART' : 'ADD'}
                  </button>
                </li>);

            })}
          </ul>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => openLicenseModal(beat)}
              className="flex-1 bg-black px-6 py-4 font-mono text-[11px] tracking-[0.2em] text-white transition-colors hover:bg-signal">
              
              COMPARE LICENCES
            </button>
            <Link
              to="/cart"
              className="border border-black px-6 py-4 text-center font-mono text-[11px] tracking-[0.2em] hover:bg-black hover:text-white">
              
              CHECKOUT
            </Link>
          </div>

          <p className="mt-4 font-mono text-[10px] leading-relaxed tracking-[0.12em] text-neutral-400">
            FILES DELIVERED INSTANTLY · LICENCE PDF INCLUDED · UNTAGGED AUDIO
          </p>
        </div>
      </div>

      {related.length > 0 &&
      <section aria-labelledby="related-title" className="border-t border-line">
          <div className="mx-auto max-w-[1440px] px-4 py-12 md:px-8">
            <h2 id="related-title" className="font-dot text-2xl tracking-[0.15em] md:text-3xl">
              MORE {beat.genre}
            </h2>
            <div className="mt-6">
              <BeatList beats={related} title={`More ${beat.genre}`} />
            </div>
          </div>
        </section>
      }
    </main>);

}