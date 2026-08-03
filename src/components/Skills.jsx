import React from 'react';
import SectionHead from './SectionHead.jsx';
import { SKILLS } from '../data.js';

export default function Skills() {
  return (
    <section className="scroll-mt-[84px] py-[110px] max-md:py-[72px]" id="skills">
      <SectionHead prompt="stack --list" title="tools i reach for" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {SKILLS.map(s => (
          <div key={s.title} className="bg-panel border border-line rounded-md p-[22px]">
            <h3 className="font-mono text-xs lowercase text-b2 mb-4 font-semibold">{s.title}</h3>
            <ul className="list-none m-0 p-0">
              {s.items.map((item, i) => (
                <li key={item} className={`py-1.5 text-sm flex items-center gap-2.5 ${i !== 0 ? 'border-t border-linesoft' : ''}`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-b2 shrink-0 shadow-[0_0_5px_rgba(91,141,239,0.35)]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
