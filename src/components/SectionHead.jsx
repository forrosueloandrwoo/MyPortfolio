import React from 'react';

export function Prompt({ children }) {
  return (
    <span className="flex items-center gap-2.5 mb-4 font-mono text-[13px] text-b2 before:content-['$'] before:text-inkdim">
      {children}
    </span>
  );
}

export default function SectionHead({ prompt, title, sub, className = '' }) {
  return (
    <div className={`max-w-[600px] mb-[52px] ${className}`}>
      <Prompt>{prompt}</Prompt>
      <h2 className="text-[clamp(24px,3.4vw,32px)] text-ink lowercase font-mono font-bold">{title}</h2>
      {sub && <p className="text-inkdim mt-3 text-[15px]">{sub}</p>}
    </div>
  );
}
