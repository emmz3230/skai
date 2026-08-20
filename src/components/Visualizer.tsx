import React from 'react';

interface VisualizerProps {
  active: boolean;
  className?: string;
}

const delays = ['0ms', '160ms', '320ms', '80ms'];

/** Four-bar animated level meter shown while a demo is playing. */
export function Visualizer({ active, className = '' }: VisualizerProps) {
  return (
    <span className={`flex h-4 items-end gap-[3px] ${className}`} aria-hidden="true">
      {delays.map((delay, index) =>
      <span
        key={index}
        className={`w-[3px] bg-current ${active ? 'visualizer-bar' : ''}`}
        style={{
          height: '100%',
          animationDelay: delay,
          transform: active ? undefined : 'scaleY(0.3)',
          transformOrigin: 'bottom'
        }} />

      )}
    </span>);

}