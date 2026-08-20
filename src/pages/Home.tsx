import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRightIcon, PlayIcon } from 'lucide-react';
import { PREVIEW_SECONDS, beats, genres, heroImage, producer } from '../data/beats';
import { BeatList } from '../components/BeatList';
import { Ticker } from '../components/Ticker';
import { useAudio } from '../contexts/AudioContext';
import { licenses } from '../data/licenses';
import { formatPrice } from '../utils/currency';
import { formatSeconds } from '../utils/time';

const specs = [
{ label: 'BEATS IN CATALOGUE', value: String(beats.length).padStart(3, '0') },
{ label: 'GENRES', value: '05' },
{ label: 'DEMO LENGTH', value: '0:30' },
{ label: 'DELIVERY', value: '00:03s' }];


export function Home() {
  const { playTrack, togglePlay, currentTrack, isPlaying, progress } = useAudio();
  const featured = beats.slice(0, 5);
  const charts = [...beats].sort((a, b) => b.plays - a.plays).slice(0, 5);
  const categories = genres.filter((genre) => genre !== 'ALL');

  return (
    <main className="w-full bg-white">
      {/* HERO */}
      <section className="border-b border-line bg-haze">
        <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-4 py-16 md:grid-cols-2 md:px-8 md:py-24">
          <div>
            <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.25em] text-neutral-500">
              <span className="h-1.5 w-1.5 bg-signal" aria-hidden="true" />
              SKAI (R) — {producer.tagline}
            </p>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
              className="mt-6 font-dot text-[13vw] leading-[0.9] tracking-[0.02em] md:text-[5.2vw]">
              
              SOUND,
              <br />
              STRIPPED
              <br />
              BACK<span className="text-signal">.</span>
            </motion.h1>
            <p className="mt-6 max-w-[40ch] font-sans text-sm leading-relaxed text-neutral-600">
              Afrobeats, amapiano and hip hop beats produced by Skai. Play a {PREVIEW_SECONDS}-second
              demo of anything in the catalogue, then licence the full files instantly.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/beats"
                className="group flex items-center gap-3 bg-black px-6 py-4 font-mono text-[11px] tracking-[0.2em] text-white hover:bg-signal">
                
                BROWSE BEATS
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <button
                type="button"
                onClick={() =>
                currentTrack?.id === beats[0].id ? togglePlay(beats[0]) : playTrack(beats[0], beats)
                }
                className="flex items-center gap-3 border border-black px-6 py-4 font-mono text-[11px] tracking-[0.2em] hover:bg-black hover:text-white">
                
                <PlayIcon className="h-3.5 w-3.5" fill="currentColor" />
                {currentTrack?.id === beats[0].id && isPlaying ?
                `PLAYING ${formatSeconds(progress)}` :
                'PLAY 30s DEMO'}
              </button>
            </div>
          </div>

          <div className="relative">
            <img
              src={heroImage}
              alt="Skai studio monitor with dot-matrix waveform display"
              className="w-full object-cover" />
            
            <span className="absolute bottom-0 right-0 bg-white px-3 py-2 font-mono text-[10px] tracking-[0.2em]">
              FIG.01 — SKAI MONITOR
            </span>
          </div>
        </div>
      </section>

      <Ticker
        items={[
        '30 SECOND DEMOS ON EVERY BEAT',
        'PRODUCED BY SKAI ONLY',
        'INSTANT LICENCE PDF',
        'NEW DROP EVERY FRIDAY']
        }
        dark />
      

      {/* SPECS */}
      <section aria-label="Catalogue stats" className="border-b border-line">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 md:grid-cols-4">
          {specs.map((spec) =>
          <div key={spec.label} className="border-b border-r border-line p-6 last:border-r-0 md:border-b-0">
              <p className="font-mono text-[10px] tracking-[0.2em] text-neutral-400">{spec.label}</p>
              <p className="mt-3 font-dot text-3xl tracking-[0.05em]">{spec.value}</p>
            </div>
          )}
        </div>
      </section>

      {/* CATEGORIES */}
      <section aria-labelledby="genre-title" className="mx-auto max-w-[1440px] px-4 py-16 md:px-8">
        <div className="flex items-end justify-between border-b border-line pb-5">
          <h2 id="genre-title" className="font-dot text-2xl tracking-[0.15em] md:text-4xl">
            BROWSE BY GENRE
          </h2>
          <Link to="/beats" className="font-mono text-[11px] tracking-[0.2em] hover:text-signal">
            ALL GENRES →
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((genre) => {
            const count = beats.filter((beat) => beat.genre === genre).length;
            return (
              <Link
                key={genre}
                to={`/beats?genre=${encodeURIComponent(genre)}`}
                className="group flex flex-col justify-between border border-line p-5 transition-colors hover:border-black hover:bg-black hover:text-white">
                
                <span className="font-mono text-[10px] tracking-[0.2em] text-neutral-400 group-hover:text-neutral-400">
                  {String(count).padStart(2, '0')} BEATS
                </span>
                <span className="mt-10 block font-dot text-xl leading-tight tracking-[0.08em]">
                  {genre}
                </span>
                <span className="mt-3 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em]">
                  OPEN
                  <ArrowRightIcon className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>);

          })}
        </div>
      </section>

      {/* FEATURED */}
      <section aria-labelledby="featured-title" className="border-t border-line">
        <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-8">
          <div className="flex items-end justify-between border-b border-line pb-5">
            <h2 id="featured-title" className="font-dot text-2xl tracking-[0.15em] md:text-4xl">
              LATEST BEATS
            </h2>
            <Link to="/beats" className="font-mono text-[11px] tracking-[0.2em] hover:text-signal">
              VIEW ALL →
            </Link>
          </div>
          <div className="mt-8">
            <BeatList beats={featured} title="Latest beats" />
          </div>
        </div>
      </section>

      {/* CHARTS */}
      <section aria-labelledby="charts-title" className="border-y border-line bg-haze">
        <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-8">
          <h2 id="charts-title" className="font-dot text-2xl tracking-[0.15em] md:text-4xl">
            MOST PLAYED
          </h2>
          <p className="mt-2 font-mono text-[11px] tracking-[0.2em] text-neutral-500">
            HIT PLAY FOR THE {PREVIEW_SECONDS} SECOND DEMO
          </p>
          <div className="mt-8">
            <BeatList beats={charts} title="Most played beats" />
          </div>
        </div>
      </section>

      {/* LICENSING */}
      <section aria-labelledby="licence-title" className="mx-auto max-w-[1440px] px-4 py-16 md:px-8">
        <h2 id="licence-title" className="font-dot text-2xl tracking-[0.15em] md:text-4xl">
          THREE LICENCES. NO SMALL PRINT.
        </h2>
        <div className="mt-8 grid border border-line md:grid-cols-3">
          {licenses.map((license) =>
          <div
            key={license.tier}
            className="flex flex-col justify-between border-b border-line p-6 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0">
            
              <div>
                <p className="font-dot text-2xl tracking-[0.12em]">{license.name}</p>
                <p className="mt-2 font-mono text-[11px] tracking-[0.15em] text-signal">
                  {formatPrice(license.price)}
                </p>
              </div>
              <p className="mt-8 font-mono text-[10px] leading-relaxed tracking-[0.12em] text-neutral-500">
                {license.features.slice(0, 3).join(' · ')}
              </p>
            </div>
          )}
        </div>
        <Link
          to="/licensing"
          className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] hover:text-signal">
          
          COMPARE LICENCES →
        </Link>
      </section>

      {/* CUSTOM WORK CTA */}
      <section className="border-t border-line bg-black text-white">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-8 px-4 py-20 md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <p className="font-mono text-[11px] tracking-[0.25em] text-neutral-400">CUSTOM WORK</p>
            <h2 className="mt-4 font-dot text-3xl leading-tight tracking-[0.1em] md:text-5xl">
              NEED SOMETHING
              <br />
              BUILT FOR <span className="text-signal">YOU</span>?
            </h2>
          </div>
          <Link
            to="/about"
            className="group flex items-center gap-3 border border-white px-6 py-4 font-mono text-[11px] tracking-[0.2em] hover:bg-white hover:text-black">
            
            BOOK SKAI
            <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </main>);

}