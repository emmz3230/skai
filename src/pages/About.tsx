import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, MailIcon } from 'lucide-react';
import { PREVIEW_SECONDS, beats, genres, heroImage, producer } from '../data/beats';
import { Ticker } from '../components/Ticker';

const process = [
{ step: '01', title: 'PREVIEW', detail: `Play a ${PREVIEW_SECONDS}-second demo of any beat in the catalogue.` },
{ step: '02', title: 'LICENCE', detail: 'Pick MP3, WAV, stems or exclusive. Pay once, no royalties owed.' },
{ step: '03', title: 'RECEIVE', detail: 'Untagged files and a signed licence PDF land in your inbox instantly.' }];


export function About() {
  const categories = genres.filter((genre) => genre !== 'ALL');

  return (
    <main className="w-full bg-white pb-24">
      <section className="border-b border-line bg-black text-white">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 py-20 md:grid-cols-2 md:px-8">
          <div>
            <p className="font-mono text-[11px] tracking-[0.25em] text-neutral-400">THE PRODUCER</p>
            <h1 className="mt-6 font-dot text-5xl leading-tight tracking-[0.06em] md:text-7xl">
              I AM <span className="text-signal">STRA</span>.
            </h1>
            <p className="mt-6 max-w-[46ch] font-sans text-sm leading-relaxed text-neutral-300">
              One producer, one catalogue. Every beat on this site was made by me — afrobeats,
              amapiano and hip hop built from the drum up in {producer.base}. No marketplace noise,
              no third-party uploads, no guessing who made what.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-6 font-mono text-[11px] tracking-[0.15em]">
              <div>
                <dt className="text-neutral-500">BASED</dt>
                <dd className="mt-2">{producer.base}</dd>
              </div>
              <div>
                <dt className="text-neutral-500">CATALOGUE</dt>
                <dd className="mt-2">{String(beats.length).padStart(3, '0')} BEATS</dd>
              </div>
              <div>
                <dt className="text-neutral-500">GENRES</dt>
                <dd className="mt-2">{categories.join(' · ')}</dd>
              </div>
              <div>
                <dt className="text-neutral-500">DEMOS</dt>
                <dd className="mt-2">0:30 FREE</dd>
              </div>
            </dl>
            <Link
              to="/beats"
              className="group mt-10 inline-flex items-center gap-3 border border-white px-6 py-4 font-mono text-[11px] tracking-[0.2em] hover:bg-white hover:text-black">
              
              HEAR THE CATALOGUE
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <img
            src={heroImage}
            alt="Stra studio monitor with dot-matrix waveform display"
            className="w-full object-cover" />
          
        </div>
      </section>

      <Ticker items={['MADE BY ONE PRODUCER', 'UNTAGGED FILES', 'CUSTOM BEATS ON REQUEST', 'MIX-READY STEMS']} />

      <section aria-labelledby="process-title" className="mx-auto max-w-[1440px] px-4 py-16 md:px-8">
        <h2 id="process-title" className="font-dot text-2xl tracking-[0.15em] md:text-4xl">
          HOW IT WORKS
        </h2>
        <div className="mt-8 grid border border-line md:grid-cols-3">
          {process.map((item) =>
          <div
            key={item.step}
            className="border-b border-line p-8 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0">
            
              <p className="font-mono text-[11px] tracking-[0.2em] text-signal">{item.step}</p>
              <p className="mt-4 font-dot text-2xl tracking-[0.1em]">{item.title}</p>
              <p className="mt-4 font-sans text-sm leading-relaxed text-neutral-600">{item.detail}</p>
            </div>
          )}
        </div>
      </section>

      <section aria-labelledby="custom-title" className="border-t border-line bg-haze">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-8 px-4 py-16 md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <h2 id="custom-title" className="font-dot text-2xl tracking-[0.12em] md:text-4xl">
              CUSTOM BEATS
            </h2>
            <p className="mt-4 max-w-[46ch] font-sans text-sm leading-relaxed text-neutral-600">
              Need something built around your reference, tempo or vocal? Send the brief and I'll
              come back with a demo inside 72 hours.
            </p>
          </div>
          <a
            href="mailto:studio@stra.audio"
            className="flex items-center gap-3 bg-black px-6 py-4 font-mono text-[11px] tracking-[0.2em] text-white hover:bg-signal">
            
            <MailIcon className="h-4 w-4" strokeWidth={1.5} />
            STUDIO@STRA.AUDIO
          </a>
        </div>
      </section>
    </main>);

}