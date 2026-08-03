import React from 'react';
import SectionHead from './SectionHead.jsx';
import { SERVICES } from '../data.js';

export default function Services() {
  return (
    <section className="scroll-mt-[84px] py-[110px] max-md:py-[72px]" id="services">
      <SectionHead prompt="services --offer" title="what i can build for you" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {SERVICES.map((s, i) => (
          <div
            key={s.title}
            className="bg-panel border border-line rounded-md p-[26px] transition hover:border-b2 hover:shadow-[0_0_0_1px_#5B8DEF,0_12px_30px_rgba(0,0,0,0.3)]"
          >
            <div className="font-mono text-line text-2xl font-extrabold mb-3.5">{String(i + 1).padStart(2, '0')}</div>
            <h3 className="text-base mb-2 text-ink font-mono font-bold">{s.title}</h3>
            <p className="text-inkdim text-sm m-0">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
