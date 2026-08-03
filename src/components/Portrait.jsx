import React from 'react';
import WindowChrome from './WindowChrome.jsx';

export default function Portrait() {
  return (
    <div className="opacity-0 translate-y-3.5 animate-kftermin-delayed w-full order-first md:order-none justify-self-center md:justify-self-end max-w-[280px] md:max-w-[340px]">
      <div className="bg-panel border border-line rounded-md overflow-hidden">
        <WindowChrome title="operator.png" />
        <div className="relative aspect-[4/5] overflow-hidden">
          <img
            className="w-full h-full object-cover block [filter:grayscale(0.15)_contrast(1.05)_saturate(0.9)]"
            src="/me.webp"
            alt="Kurt Andrew Forrosuelo"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(10,14,22,0) 55%, rgba(10,14,22,0.55) 100%), repeating-linear-gradient(to bottom, rgba(91,141,239,0.05) 0px, rgba(91,141,239,0.05) 1px, transparent 1px, transparent 3px)',
            }}
          />
          <span className="absolute left-3 bottom-3 flex items-center gap-1.5 font-mono text-[11px] text-b1 bg-bg/55 border border-line px-2.5 py-1.5 rounded-full backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-b2 shadow-[0_0_8px_rgba(91,141,239,0.35)] animate-kfpulse" />
            operator: online
          </span>
        </div>
      </div>
    </div>
  );
}
