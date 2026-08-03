import React from 'react';

export default function Footer() {
  return (
    <footer className="max-w-[1120px] mx-auto px-8 py-[30px] border-t border-line flex justify-between items-center flex-wrap gap-3">
      <a href="#home" className="font-mono font-extrabold text-[17px] text-ink">kf<span className="text-b2">_</span></a>
      <p className="font-mono text-inkdim text-[12.5px] m-0">
        // © {new Date().getFullYear()} Kurt Andrew Forrosuelo — all rights reserved
      </p>
    </footer>
  );
}
