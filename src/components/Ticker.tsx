import React from 'react';

interface TickerProps {
  items: string[];
  dark?: boolean;
}

export function Ticker({ items, dark = false }: TickerProps) {
  const doubled = [...items, ...items];

  return (
    <div
      className={`overflow-hidden border-y ${
      dark ? 'border-black bg-black text-white' : 'border-line bg-white text-black'}`
      }>
      
      <div className="flex w-max animate-marquee py-2.5">
        {doubled.map((item, index) =>
        <span
          key={`${item}-${index}`}
          className="flex items-center gap-6 whitespace-nowrap px-6 font-mono text-[11px] tracking-[0.25em]">
          
            {item}
            <span className="h-1.5 w-1.5 bg-signal" aria-hidden="true" />
          </span>
        )}
      </div>
    </div>);

}