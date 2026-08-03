import React from 'react';
import { Prompt } from './SectionHead.jsx';
import { EDUCATION, ACHIEVEMENTS } from '../data.js';

function EduItem({ title, org, year }) {
  return (
    <div className="border-t border-linesoft first:border-t-0 py-[18px] flex justify-between gap-5">
      <div>
        <h3 className="text-[15.5px] text-ink font-mono font-bold">{title}</h3>
        <span className="text-inkdim text-[13.5px] mt-1 block font-mono">{org}</span>
      </div>
      <span className="font-mono text-b2 text-[13px] whitespace-nowrap">{year}</span>
    </div>
  );
}

export default function Education() {
  return (
    <section className="scroll-mt-[84px] py-[110px] max-md:py-[72px]" id="education">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-14">
        <div>
          <div className="mb-[22px]">
            <Prompt>cat education.log</Prompt>
            <h2 className="text-[clamp(24px,3.4vw,32px)] text-ink lowercase font-mono font-bold">education</h2>
          </div>
          {EDUCATION.map(e => <EduItem key={e.title} {...e} />)}
        </div>
        <div id="achievements">
          <div className="mb-[22px]">
            <Prompt>cat achievements.log</Prompt>
            <h2 className="text-[clamp(24px,3.4vw,32px)] text-ink lowercase font-mono font-bold">certifications</h2>
          </div>
          {ACHIEVEMENTS.map((a, i) => <EduItem key={i} {...a} />)}
        </div>
      </div>
    </section>
  );
}
