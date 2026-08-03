import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data.js';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const sections = NAV_LINKS.map(l => document.querySelector(l.href)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive('#' + entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach(s => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[100] bg-bg/90 backdrop-blur-md border-b border-line">
        <nav className="max-w-[1120px] mx-auto px-8 py-4 flex items-center justify-between">
          <a href="#home" className="font-mono font-extrabold text-[17px] tracking-tight text-ink">
            kf<span className="text-b2">_</span>
          </a>

          <ul className={`
            list-none m-0 p-0 gap-6 font-mono text-[12.5px] flex-col
            absolute top-full left-0 right-0 bg-bg border-b border-line px-8 py-5
            md:static md:flex md:flex-row md:border-0 md:p-0 md:bg-transparent
            ${open ? 'flex' : 'hidden'}
          `}>
            {NAV_LINKS.map(l => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={active === l.href ? 'true' : undefined}
                  className={`lowercase transition-colors hover:text-b2 before:content-['./'] before:text-line
                    ${active === l.href ? 'text-b1' : 'text-inkdim'}`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            className="md:hidden bg-transparent border-none cursor-pointer text-ink"
            aria-label="Toggle menu"
            onClick={() => setOpen(o => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>
      <div className="h-[70px]" />
    </>
  );
}
