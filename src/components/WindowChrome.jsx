import React from 'react';

export default function WindowChrome({ title }) {
  return (
    <div className="flex items-center gap-2 px-3.5 py-2.5 border-b border-linesoft">
      <span className="w-[9px] h-[9px] rounded-full bg-b1" />
      <span className="w-[9px] h-[9px] rounded-full bg-b2" />
      <span className="w-[9px] h-[9px] rounded-full bg-b3" />
      <span className="ml-1.5 font-mono text-[11.5px] text-inkdim">{title}</span>
    </div>
  );
}
