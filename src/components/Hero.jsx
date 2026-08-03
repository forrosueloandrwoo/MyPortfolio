import React, { useEffect, useState } from 'react';
import { Github, Linkedin, Facebook, Mail } from 'lucide-react';
import WindowChrome from './WindowChrome.jsx';
import HeroCanvas from './HeroCanvas.jsx';
import Portrait from './Portrait.jsx';
import { YOUR_NAME, ROLES } from '../data.js';

const reveal = (shown) =>
  `transition-all duration-500 ${shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2.5'}`;

export default function Hero({ start }) {
  const [tl, setTl] = useState(['', '', '', '']);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [revealed, setRevealed] = useState({ desc: false, status: false, ctas: false, socials: false });

  useEffect(() => {
    if (!start) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cancelled = false;

    const typeInto = (setter, text, speed) => new Promise(resolve => {
      if (reduceMotion) { setter(text); resolve(); return; }
      let i = 0;
      (function step() {
        if (cancelled) return resolve();
        setter(text.slice(0, i));
        i++;
        if (i <= text.length) setTimeout(step, speed); else resolve();
      })();
    });

    const wait = ms => new Promise(r => setTimeout(r, ms));

    async function runBoot() {
      await typeInto(v => setTl(t => [v, t[1], t[2], t[3]]), '$ whoami', 35);
      await wait(150);
      await typeInto(v => setTl(t => [t[0], v, t[2], t[3]]), YOUR_NAME.toLowerCase().replace(/\s+/g, '_'), 30);
      await wait(250);
      await typeInto(v => setTl(t => [t[0], t[1], v, t[3]]), '$ status --check', 35);
      await wait(150);
      await typeInto(v => setTl(t => [t[0], t[1], t[2], v]), 'open_for_freelance: true', 30);
      await wait(300);
      await typeInto(setName, YOUR_NAME, 45);
      await wait(200);
      if (cancelled) return;
      ['desc', 'status', 'ctas', 'socials'].forEach((key, idx) => {
        setTimeout(() => setRevealed(r => ({ ...r, [key]: true })), idx * 140);
      });
      setTimeout(() => { if (!cancelled) typeRoles(); }, 500);
    }

    function typeRoles() {
      if (reduceMotion) { setRole(ROLES[0]); return; }
      let ri = 0, ci = 0, deleting = false;
      (function tick() {
        if (cancelled) return;
        const current = ROLES[ri];
        if (!deleting) {
          ci++;
          setRole(current.slice(0, ci));
          if (ci === current.length) { deleting = true; setTimeout(tick, 1400); return; }
        } else {
          ci--;
          setRole(current.slice(0, ci));
          if (ci === 0) { deleting = false; ri = (ri + 1) % ROLES.length; }
        }
        setTimeout(tick, deleting ? 35 : 65);
      })();
    }

    runBoot();
    return () => { cancelled = true; };
  }, [start]);

  return (
    <section className="scroll-mt-[84px] pt-20 relative overflow-hidden" id="home">
      <HeroCanvas />
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] gap-10 items-start">
        <div className="max-w-[720px] bg-panel border border-line rounded-md opacity-0 translate-y-3.5 animate-kftermin">
          <WindowChrome title="whoami.sh" />
          <div className="px-[28px] pt-[26px] pb-8">
            <div className="font-mono text-[14.5px] text-inkdim mb-1 min-h-[1.4em]">{tl[0]}</div>
            <div className="font-mono text-[14.5px] text-ink mb-1 min-h-[1.4em]">{tl[1]}</div>
            <div className="font-mono text-[14.5px] text-inkdim mb-1 min-h-[1.4em]">{tl[2]}</div>
            <div className="font-mono text-[14.5px] text-ink mb-1 min-h-[1.4em]">{tl[3]}</div>

            <h1 className="font-mono font-bold text-[clamp(38px,5.4vw,58px)] mt-[18px] text-ink leading-[1.08] min-h-[1.1em]">
              {name}<span className="animate-kfblink">_</span>
            </h1>
            <span className="font-mono text-b2 text-[clamp(15px,1.8vw,18px)] mt-3.5 block min-h-[1.4em]">{role}</span>

            <p className={`text-inkdim max-w-[520px] mt-5 text-[15.5px] ${reveal(revealed.desc)}`}>
              I build clean, dependable web applications — front to back. Currently taking on freelance work; bring me a problem worth solving.
            </p>

            <span className={`inline-flex items-center gap-2 mt-6 font-mono text-xs text-inkdim border border-line px-3.5 py-1.5 rounded-full ${reveal(revealed.status)}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-b2 shadow-[0_0_8px_rgba(91,141,239,0.35)] animate-kfpulse" />
              available for freelance
            </span>

            <div className={`flex gap-3.5 mt-7 flex-wrap ${reveal(revealed.ctas)}`}>
              <a href="#contact" className="inline-flex items-center gap-2 px-[22px] py-3 rounded-md font-mono font-semibold text-[13px] bg-b3 text-white border border-b3 transition hover:bg-b2 hover:shadow-[0_0_0_4px_rgba(91,141,239,0.35)]">
                hire_me()
              </a>
              <a href="#" className="inline-flex items-center gap-2 px-[22px] py-3 rounded-md font-mono font-semibold text-[13px] border border-line text-ink transition hover:border-b2 hover:text-b2">
                view_resume
              </a>
            </div>

            <div className={`flex gap-3 mt-[34px] ${reveal(revealed.socials)}`}>
              <a href="mailto:04kurt.f@gmail.com" title="Email" className="w-9 h-9 border border-line rounded-md flex items-center justify-center text-inkdim transition hover:border-b2 hover:text-b2">
                <Mail size={15} />
              </a>
              <a href="https://github.com/forrosueloandrwoo" target="_blank" rel="noopener noreferrer" title="GitHub" className="w-9 h-9 border border-line rounded-md flex items-center justify-center text-inkdim transition hover:border-b2 hover:text-b2">
                <Github size={15} />
              </a>
              <a href="https://www.linkedin.com/in/kurt-andrew-forrosuelo-b61b42402/" target="_blank" rel="noopener noreferrer" title="LinkedIn" className="w-9 h-9 border border-line rounded-md flex items-center justify-center text-inkdim transition hover:border-b2 hover:text-b2">
                <Linkedin size={15} />
              </a>
              <a href="https://web.facebook.com/kurt.andrew.forrosuelo.2025" target="_blank" rel="noopener noreferrer" title="Facebook" className="w-9 h-9 border border-line rounded-md flex items-center justify-center text-inkdim transition hover:border-b2 hover:text-b2">
                <Facebook size={15} />
              </a>
            </div>
          </div>
        </div>

        <Portrait />
      </div>
    </section>
  );
}
