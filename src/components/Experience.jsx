import React from 'react';
import SectionHead from './SectionHead.jsx';
import { EXPERIENCE } from '../data.js';

export default function Experience() {
  return (
    <section className="scroll-mt-[84px] py-[110px] max-md:py-[72px]" id="experience">
      <SectionHead prompt="git log --oneline" title="where i've worked" sub="A running history of roles, projects and what shipped." />
      <div className="relative pl-7 border-l border-line">
        {EXPERIENCE.map(e => (
          <div key={e.hash} className="relative pb-11 last:pb-0">
            <span className="absolute -left-[33px] top-1.5 w-2.5 h-2.5 bg-bg border-2 border-b2 rounded-sm" />
            <span className="block font-mono text-xs text-inkdim mb-1.5">
              <span className="font-mono text-[11.5px] text-inkdim">{e.hash}</span> {e.date}
            </span>
            <h3 className="text-[17px] text-ink font-mono font-bold">{e.title}</h3>
            <span className="text-b2 text-[13.5px] mt-0.5 block font-mono">{e.org}</span>
            <p className="text-inkdim my-2.5 max-w-[620px] text-[14.5px]">{e.desc}</p>
            <div className="flex gap-2 flex-wrap">
              {e.tags.map(t => (
                <span key={t} className="font-mono text-[11px] text-inkdim border border-line px-2.5 py-1 rounded">{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
