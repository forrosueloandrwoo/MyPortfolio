import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Prompt } from './SectionHead.jsx';
import { PROJECTS } from '../data.js';

export default function Work() {
  const doubled = [...PROJECTS, ...PROJECTS];

  return (
    <>
      <section className="scroll-mt-[84px] py-[110px] max-md:py-[72px]" id="work">
        <div className="max-w-[600px] mb-[52px]">
          <Prompt>ls ~/projects</Prompt>
          <h2 className="text-[clamp(24px,3.4vw,32px)] text-ink lowercase font-mono font-bold">things i've shipped</h2>
          <p className="text-inkdim mt-3 text-[15px]">Click a screenshot to open the live project.</p>
          <span className="font-mono text-xs text-inkdim mt-2 block">→ hover (or tab into it) to pause the scroll</span>
        </div>
      </section>

      <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] overflow-hidden marquee-mask">
        <div className="flex gap-6 w-max py-1.5 marquee-track">
          {doubled.map((p, i) => {
            const isDuplicate = i >= PROJECTS.length;
            return (
              <a
                className="flex-none w-[320px] block text-inherit group"
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                key={`${p.id}-${i}`}
                aria-hidden={isDuplicate ? 'true' : undefined}
                tabIndex={isDuplicate ? -1 : undefined}
              >
                <div className="bg-panel border border-line rounded-md overflow-hidden transition group-hover:border-b2 group-hover:shadow-[0_0_0_1px_#5B8DEF,0_16px_34px_rgba(0,0,0,0.35)] group-hover:-translate-y-1">
                  <img
                    className="w-full aspect-video object-cover block border-b border-linesoft [filter:saturate(0.9)]"
                    src={p.img}
                    alt={isDuplicate ? '' : `${p.name} screenshot`}
                    loading="lazy"
                  />
                  <div className="px-4 py-3.5 flex items-center justify-between gap-2.5">
                    <span className="font-mono text-[13.5px] text-ink">{p.name}</span>
                    <ArrowUpRight size={14} className="text-inkdim transition group-hover:text-b2 group-hover:translate-x-1" />
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </>
  );
}
