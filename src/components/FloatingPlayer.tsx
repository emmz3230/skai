import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  LoaderIcon,
  PauseIcon,
  PlayIcon,
  SkipBackIcon,
  SkipForwardIcon,
  Volume2Icon,
  VolumeXIcon,
  XIcon } from
'lucide-react';
import { useAudio } from '../contexts/AudioContext';
import { useCart } from '../contexts/CartContext';
import { PREVIEW_SECONDS } from '../data/beats';
import { formatPrice } from '../utils/currency';
import { formatSeconds } from '../utils/time';
import { Visualizer } from './Visualizer';

export function FloatingPlayer() {
  const {
    currentTrack,
    isPlaying,
    isLoading,
    hasError,
    progress,
    duration,
    volume,
    isMuted,
    togglePlay,
    next,
    previous,
    seek,
    changeVolume,
    toggleMute,
    stop
  } = useAudio();
  const { openLicenseModal } = useCart();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40">
      <AnimatePresence initial={false} mode="wait">
        {currentTrack ?
        <motion.aside
          key="player"
          initial={{ y: 96, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 96, opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
          aria-label="Demo player"
          className="border-t border-black bg-white">
          
            <div className="mx-auto grid max-w-[1440px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,1fr)] md:px-8">
              {/* LEFT — track */}
              <div className="flex min-w-0 items-center gap-3">
                <img src={currentTrack.cover} alt="" className="h-11 w-11 shrink-0 object-cover" />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    {isPlaying && <Visualizer active className="text-signal" />}
                    <Link
                    to={`/beats/${currentTrack.id}`}
                    className="truncate font-mono text-[11px] tracking-[0.15em] hover:text-signal">
                    
                      {currentTrack.title}
                    </Link>
                  </div>
                  <p className="truncate font-mono text-[10px] tracking-[0.15em] text-neutral-400">
                    {currentTrack.key} | {currentTrack.bpm} BPM
                  </p>
                </div>
              </div>

              {/* CENTRE — transport */}
              <div className="col-span-2 flex items-center gap-3 md:col-span-1">
                <div className="flex items-center gap-1">
                  <button
                  type="button"
                  onClick={previous}
                  aria-label="Previous beat"
                  className="flex h-9 w-9 items-center justify-center text-neutral-500 hover:text-black">
                  
                    <SkipBackIcon className="h-4 w-4" fill="currentColor" />
                  </button>
                  <button
                  type="button"
                  onClick={() => togglePlay()}
                  aria-label={isPlaying ? 'Pause demo' : 'Play demo'}
                  className="flex h-10 w-10 items-center justify-center bg-black text-white transition-colors hover:bg-signal">
                  
                    {isLoading ?
                  <LoaderIcon className="h-4 w-4 animate-spin" strokeWidth={2} /> :
                  isPlaying ?
                  <PauseIcon className="h-4 w-4" fill="currentColor" /> :

                  <PlayIcon className="h-4 w-4" fill="currentColor" />
                  }
                  </button>
                  <button
                  type="button"
                  onClick={next}
                  aria-label="Next beat"
                  className="flex h-9 w-9 items-center justify-center text-neutral-500 hover:text-black">
                  
                    <SkipForwardIcon className="h-4 w-4" fill="currentColor" />
                  </button>
                </div>

                <span className="w-9 shrink-0 font-mono text-[10px] tracking-[0.1em] text-neutral-400">
                  {formatSeconds(progress)}
                </span>
                <input
                type="range"
                min={0}
                max={duration}
                step={0.1}
                value={Math.min(progress, duration)}
                onChange={(event) => seek(Number(event.target.value))}
                aria-label="Seek within demo"
                className="h-1 w-full cursor-pointer appearance-none bg-line accent-signal" />
              
                <span className="w-9 shrink-0 text-right font-mono text-[10px] tracking-[0.1em] text-neutral-400">
                  {formatSeconds(duration)}
                </span>
              </div>

              {/* RIGHT — volume + buy */}
              <div className="col-span-2 flex items-center justify-end gap-3 md:col-span-1">
                <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted || volume === 0 ? 'Unmute' : 'Mute'}
                className="flex h-9 w-9 items-center justify-center text-neutral-500 hover:text-black">
                
                  {isMuted || volume === 0 ?
                <VolumeXIcon className="h-4 w-4" strokeWidth={1.5} /> :

                <Volume2Icon className="h-4 w-4" strokeWidth={1.5} />
                }
                </button>
                <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={isMuted ? 0 : volume}
                onChange={(event) => changeVolume(Number(event.target.value))}
                aria-label="Volume"
                className="h-1 w-20 cursor-pointer appearance-none bg-line accent-signal" />
              
                <button
                type="button"
                onClick={() => openLicenseModal(currentTrack)}
                className="whitespace-nowrap border border-black px-3 py-2 font-mono text-[10px] tracking-[0.15em] hover:bg-black hover:text-white">
                
                  {formatPrice(currentTrack.price)}
                </button>
                <button
                type="button"
                onClick={stop}
                aria-label="Close player"
                className="flex h-9 w-9 items-center justify-center text-neutral-400 hover:text-signal">
                
                  <XIcon className="h-4 w-4" />
                </button>
              </div>
            </div>

            <p
            className={`border-t border-line px-4 py-1.5 font-mono text-[9px] tracking-[0.2em] md:px-8 ${
            hasError ? 'text-signal' : 'text-neutral-400'}`
            }>
            
              {hasError ?
            'DEMO UNAVAILABLE — CHECK YOUR CONNECTION' :
            `${PREVIEW_SECONDS} SECOND DEMO · FULL MASTER ${currentTrack.duration} ON LICENCE`}
            </p>
          </motion.aside> :

        <motion.div
          key="placeholder"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="border-t border-line bg-white/95 backdrop-blur">
          
            <div className="mx-auto flex max-w-[1440px] items-center gap-3 px-4 py-2.5 md:px-8">
              <span className="h-2 w-2 shrink-0 bg-signal" aria-hidden="true" />
              <p className="truncate font-mono text-[10px] tracking-[0.2em] text-neutral-500">
                NO BEAT LOADED — HIT PLAY FOR A {PREVIEW_SECONDS} SECOND DEMO
              </p>
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}