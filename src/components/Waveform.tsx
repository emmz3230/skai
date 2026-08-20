import React from 'react';

interface WaveformProps {
  data: string;
  /** 0-100 played percentage */
  progress?: number;
  active?: boolean;
  height?: number;
  onSeek?: (percent: number) => void;
}

export function Waveform({
  data,
  progress = 0,
  active = false,
  height = 40,
  onSeek
}: WaveformProps) {
  const bars = data.split('').map((char) => Number(char));

  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!onSeek) return;
    const rect = event.currentTarget.getBoundingClientRect();
    onSeek((event.clientX - rect.left) / rect.width * 100);
  };

  return (
    <div
      className={`flex w-full items-end gap-[2px] ${onSeek ? 'cursor-pointer' : ''}`}
      style={{ height }}
      onClick={handleClick}
      aria-hidden="true">
      
      {bars.map((value, index) => {
        const played = active && index / bars.length * 100 <= progress;
        return (
          <span
            key={index}
            className={`flex-1 transition-colors duration-150 ${
            played ? 'bg-signal' : active ? 'bg-black' : 'bg-neutral-300'}`
            }
            style={{ height: `${Math.max(8, value / 9 * 100)}%` }} />);


      })}
    </div>);

}