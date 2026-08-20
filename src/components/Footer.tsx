import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRightIcon } from 'lucide-react';
import { genres } from '../data/beats';

const columns: {title: string;items: {label: string;to: string;}[];}[] = [
{
  title: 'GENRES',
  items: genres.
  filter((genre) => genre !== 'ALL').
  map((genre) => ({ label: genre, to: `/beats?genre=${encodeURIComponent(genre)}` }))
},
{
  title: 'LICENSING',
  items: [
  { label: 'MP3 LEASE', to: '/licensing' },
  { label: 'WAV LEASE', to: '/licensing' },
  { label: 'TRACKOUT', to: '/licensing' },
  { label: 'EXCLUSIVE', to: '/licensing' }]

},
{
  title: 'STUDIO',
  items: [
  { label: 'ABOUT SKAI', to: '/about' },
  { label: 'CUSTOM BEATS', to: '/about' },
  { label: 'CATALOGUE', to: '/beats' },
  { label: 'CART', to: '/cart' }]

}];


export function Footer() {
  return (
    <footer className="border-t border-line bg-paper pb-24 md:pb-28">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="grid gap-10 border-b border-line py-12 md:grid-cols-4">
          <div>
            <p className="font-dot text-3xl tracking-[0.25em]">SKAI</p>
            <p className="mt-4 max-w-[24ch] font-mono text-[11px] leading-relaxed tracking-[0.1em] text-neutral-500">
              AFROBEATS, AMAPIANO AND HIP HOP BEATS. ONE PRODUCER. 30 SECOND DEMOS.
            </p>
          </div>
          {columns.map((column) =>
          <div key={column.title}>
              <p className="font-mono text-[10px] tracking-[0.2em] text-neutral-400">{column.title}</p>
              <ul className="mt-4 space-y-3">
                {column.items.map((item) =>
              <li key={`${column.title}-${item.label}`}>
                    <Link
                  to={item.to}
                  className="group inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.15em] hover:text-signal">
                  
                      {item.label}
                      <ArrowUpRightIcon className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>
                  </li>
              )}
              </ul>
            </div>
          )}
        </div>
        <div className="flex flex-col gap-2 py-6 font-mono text-[10px] tracking-[0.2em] text-neutral-400 md:flex-row md:items-center md:justify-between">
          <span>© 2026 SKAI AUDIO.</span>
          <span>LAGOS → LONDON</span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 bg-signal" aria-hidden="true" />
            STUDIO OPEN
          </span>
        </div>
      </div>
    </footer>);

}