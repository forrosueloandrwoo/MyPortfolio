import React from 'react';
import SectionHead from './SectionHead.jsx';
import { HOBBIES } from '../data.js';

export default function Hobbies() {
  return (
    <section className="scroll-mt-[84px] py-[110px] max-md:py-[72px]" id="hobbies">
      <SectionHead
        prompt="ls ~/off-duty"
        title="when i'm not at the keyboard"
        sub="(so, still at the keyboard, but a different kind of screen)"
      />
      <ul className="list-none m-0 px-6 py-2 bg-panel border border-line rounded-md">
        {HOBBIES.map((h, i) => (
          <li
            key={h.name}
            className={`grid grid-cols-[150px_1fr] gap-5 py-4 font-mono text-sm ${i !== 0 ? 'border-t border-linesoft' : ''}`}
          >
            <span className="text-b2 after:content-['/'] after:text-inkdim">{h.name}</span>
            <span className="text-inkdim font-sans text-[14.5px]">{h.desc}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
