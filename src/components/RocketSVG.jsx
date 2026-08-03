import React from 'react';

export default function RocketSVG() {
  return (
    <svg viewBox="0 0 60 140" xmlns="http://www.w3.org/2000/svg" className="block w-[46px] h-auto">
      <ellipse cx="30" cy="118" rx="9" ry="5" fill="#C6CCD6" stroke="#8A93A3" strokeWidth="1.5" />
      <path
        d="M30 6 C42 26 46 55 46 88 L46 108 C46 113 39 118 30 118 C21 118 14 113 14 108 L14 88 C14 55 18 26 30 6 Z"
        fill="#F4F2EE" stroke="#B0B6C0" strokeWidth="2"
      />
      <path d="M30 6 C36 24 39 46 40 70 L20 70 C21 46 24 24 30 6 Z" fill="#E4372E" stroke="#B32B22" strokeWidth="1" />
      <rect x="14" y="82" width="32" height="9" fill="#E4372E" />
      <circle cx="30" cy="52" r="8" fill="#3B4656" stroke="#F4F2EE" strokeWidth="2.5" />
      <circle cx="30" cy="52" r="3.4" fill="#9FD8E8" />
      <path d="M14 92 L2 116 L14 108 Z" fill="#E4372E" stroke="#B32B22" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M46 92 L58 116 L46 108 Z" fill="#E4372E" stroke="#B32B22" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M21 108 L30 130 L39 108 Z" fill="#DADDE2" stroke="#8A93A3" strokeWidth="1.4" />
    </svg>
  );
}
