import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LayoutGridIcon, ListIcon, SearchIcon, SlidersHorizontalIcon } from 'lucide-react';
import { PREVIEW_SECONDS, beats, genres } from '../data/beats';
import { BeatList } from '../components/BeatList';
import { BeatCard } from '../components/BeatCard';

type SortKey = 'POPULAR' | 'PRICE_LOW' | 'PRICE_HIGH' | 'BPM';
type ViewMode = 'LIST' | 'GRID';

const sorts: {key: SortKey;label: string;}[] = [
{ key: 'POPULAR', label: 'POPULAR' },
{ key: 'PRICE_LOW', label: 'PRICE ↑' },
{ key: 'PRICE_HIGH', label: 'PRICE ↓' },
{ key: 'BPM', label: 'BPM' }];


export function Beats() {
  const [params, setParams] = useSearchParams();
  const [view, setView] = useState<ViewMode>('LIST');
  const genre = params.get('genre') ?? 'ALL';
  const query = params.get('q') ?? '';
  const sort = params.get('sort') as SortKey | null ?? 'POPULAR';

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (!value || value === 'ALL') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setParams(next, { replace: true });
  };

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    const filtered = beats.filter((beat) => {
      const matchesGenre = genre === 'ALL' || beat.genre === genre;
      const matchesQuery =
      term === '' ||
      beat.title.toLowerCase().includes(term) ||
      beat.genre.toLowerCase().includes(term) ||
      beat.key.toLowerCase().includes(term) ||
      beat.tags.some((tag) => tag.toLowerCase().includes(term));
      return matchesGenre && matchesQuery;
    });

    return [...filtered].sort((a, b) => {
      if (sort === 'PRICE_LOW') return a.price - b.price;
      if (sort === 'PRICE_HIGH') return b.price - a.price;
      if (sort === 'BPM') return a.bpm - b.bpm;
      return b.plays - a.plays;
    });
  }, [genre, query, sort]);

  return (
    <main className="w-full bg-white pb-24">
      <div className="border-b border-line bg-haze">
        <div className="mx-auto max-w-[1440px] px-4 py-12 md:px-8">
          <p className="font-mono text-[11px] tracking-[0.25em] text-neutral-500">
            BEAT STORE · PRODUCED BY SKAI
          </p>
          <h1 className="mt-4 font-dot text-4xl tracking-[0.1em] md:text-6xl">
            {genre === 'ALL' ? 'ALL BEATS' : genre}
          </h1>
          <p className="mt-4 font-mono text-[11px] tracking-[0.2em] text-neutral-500">
            EVERY BEAT STREAMS A {PREVIEW_SECONDS} SECOND DEMO. LICENCE TO UNLOCK THE MASTER.
          </p>
        </div>
      </div>

      <div className="sticky top-14 z-30 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:px-8">
          <label className="flex flex-1 items-center gap-2 border border-line px-3 py-2 focus-within:border-black">
            <SearchIcon className="h-4 w-4 shrink-0 text-neutral-400" strokeWidth={1.5} />
            <span className="sr-only">Search beats</span>
            <input
              value={query}
              onChange={(event) => update('q', event.target.value)}
              placeholder="SEARCH TITLE, GENRE, KEY, TAG"
              className="w-full bg-transparent font-mono text-[11px] tracking-[0.15em] outline-none placeholder:text-neutral-400" />
            
          </label>

          <div className="hide-scrollbar flex gap-2 overflow-x-auto">
            {genres.map((item) =>
            <button
              key={item}
              type="button"
              onClick={() => update('genre', item)}
              className={`whitespace-nowrap border px-3 py-2 font-mono text-[10px] tracking-[0.2em] transition-colors ${
              genre === item ? 'border-black bg-black text-white' : 'border-line hover:border-black'}`
              }>
              
                {item}
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 md:ml-auto">
            <SlidersHorizontalIcon className="h-4 w-4 shrink-0 text-neutral-400" strokeWidth={1.5} />
            <div className="hide-scrollbar flex gap-2 overflow-x-auto">
              {sorts.map((item) =>
              <button
                key={item.key}
                type="button"
                onClick={() => update('sort', item.key)}
                className={`whitespace-nowrap border px-3 py-2 font-mono text-[10px] tracking-[0.2em] transition-colors ${
                sort === item.key ?
                'border-black text-black' :
                'border-line text-neutral-500 hover:border-black'}`
                }>
                
                  {item.label}
                </button>
              )}
            </div>

            <div className="ml-1 hidden items-center border border-line lg:flex">
              <button
                type="button"
                onClick={() => setView('LIST')}
                aria-label="List view"
                aria-pressed={view === 'LIST'}
                className={`flex h-9 w-9 items-center justify-center ${
                view === 'LIST' ? 'bg-black text-white' : 'text-neutral-500 hover:text-black'}`
                }>
                
                <ListIcon className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => setView('GRID')}
                aria-label="Grid view"
                aria-pressed={view === 'GRID'}
                className={`flex h-9 w-9 items-center justify-center ${
                view === 'GRID' ? 'bg-black text-white' : 'text-neutral-500 hover:text-black'}`
                }>
                
                <LayoutGridIcon className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-4 py-8 md:px-8">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[10px] tracking-[0.2em] text-neutral-400">
            {String(results.length).padStart(3, '0')} RESULTS
          </p>
          {(genre !== 'ALL' || query !== '') &&
          <button
            type="button"
            onClick={() => setParams(new URLSearchParams(), { replace: true })}
            className="font-mono text-[10px] tracking-[0.2em] text-neutral-500 hover:text-signal">
            
              RESET FILTERS ✕
            </button>
          }
        </div>

        <div className="mt-6">
          {view === 'LIST' ?
          <BeatList beats={results} title="Beat catalogue" /> :

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {results.map((beat) =>
            <BeatCard key={beat.id} beat={beat} queue={results} />
            )}
            </div>
          }
        </div>
      </div>
    </main>);

}