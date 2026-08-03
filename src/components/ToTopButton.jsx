import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function ToTopButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href="#home"
      aria-label="Back to top"
      className={`fixed right-[22px] bottom-[22px] z-[80] w-[42px] h-[42px] rounded-full bg-panel border border-line
        text-inkdim flex items-center justify-center transition-all
        hover:border-b2 hover:text-b2
        ${show ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-2 pointer-events-none'}`}
    >
      <ArrowUpRight size={18} style={{ transform: 'rotate(-45deg)' }} />
    </a>
  );
}
