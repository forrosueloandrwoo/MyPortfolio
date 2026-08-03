import React from 'react';
import SectionHead from './SectionHead.jsx';

export default function About() {
  return (
    <section className="scroll-mt-[84px] py-[110px] max-md:py-[72px]" id="about">
      <SectionHead prompt="cat about.md" title="a little context" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-14">
        <div className="text-[15px] text-inkdim space-y-4">
          <p>
            I'm a Full Stack Developer based in <strong className="text-ink font-semibold">Mandaue City, Cebu, Philippines</strong>.
            I like things clean — clean code, clean interfaces, clean git history. Neat is a personality trait at this point.
          </p>
          <p>
            Day to day I work in <strong className="text-ink font-semibold">React, Node.js</strong> and{' '}
            <strong className="text-ink font-semibold">Firebase / PostgreSQL</strong>, with React Native for mobile —
            always open to picking up new frameworks along the way.
          </p>
          <p>
            I hold a BSIT degree from the University of Science and Technology of Southern Philippines (USTP) — CDO.
            Outside of work you'll find me outdoors, on a trail, or several hours deep into a game I said I'd only play for thirty minutes.
          </p>
        </div>
        <div>
          <div className="grid grid-cols-2 gap-x-7 gap-y-5">
            <div>
              <div className="font-mono text-[11px] text-b2 mb-1 lowercase">location</div>
              <div className="font-medium text-[14.5px]">Mandaue City, Cebu, PH</div>
            </div>
            <div>
              <div className="font-mono text-[11px] text-b2 mb-1 lowercase">email</div>
              <div className="font-medium text-[14.5px]">04kurt.f@gmail.com</div>
            </div>
            <div>
              <div className="font-mono text-[11px] text-b2 mb-1 lowercase">phone</div>
              <div className="font-medium text-[14.5px]">0966 625 7990</div>
            </div>
            <div>
              <div className="font-mono text-[11px] text-b2 mb-1 lowercase">status</div>
              <div className="font-medium text-[14.5px]">open for freelance</div>
            </div>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-[22px] py-3 rounded-md font-mono font-semibold text-[13px] bg-b3 text-white border border-b3 transition hover:bg-b2 hover:shadow-[0_0_0_4px_rgba(91,141,239,0.35)] mt-[30px]"
          >
            let's talk
          </a>
        </div>
      </div>
    </section>
  );
}
