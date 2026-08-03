import React, { useCallback, useEffect, useRef, useState } from 'react';
import RocketSVG from './RocketSVG.jsx';

export default function Loader({ onDone }) {
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);
  const [statusIdx, setStatusIdx] = useState(0);
  const [puffs, setPuffs] = useState([]);
  const rocketRef = useRef(null);
  const puffIdRef = useRef(0);

  const messages = [
    <>$ ignition sequence <span className="text-b2">engaged_</span></>,
    <>$ fuel check <span className="text-b2">ok_</span></>,
    <>$ liftoff <span className="text-b2">in 3... 2... 1_</span></>,
  ];

  const finish = useCallback(() => {
    setHidden(true);
    setTimeout(() => { setRemoved(true); onDone(); }, 700);
  }, [onDone]);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) { finish(); return; }

    const msgTimer = setInterval(() => {
      setStatusIdx(i => Math.min(i + 1, messages.length - 1));
    }, 700);

    let puffCount = 0;
    const puffTimer = setInterval(() => {
      if (puffCount >= 6) { clearInterval(puffTimer); return; }
      const id = puffIdRef.current++;
      const size = 8 + Math.random() * 10;
      const px = Math.random() * 40 - 20;
      const left = Math.random() * 20 - 10;
      setPuffs(p => [...p, { id, size, px, left }]);
      setTimeout(() => setPuffs(p => p.filter(pf => pf.id !== id)), 1500);
      puffCount++;
    }, 220);

    const safety = setTimeout(() => {
      clearInterval(msgTimer);
      clearInterval(puffTimer);
      finish();
    }, 3200);

    const el = rocketRef.current;
    const onAnimEnd = () => {
      clearInterval(msgTimer);
      clearInterval(puffTimer);
      clearTimeout(safety);
      finish();
    };
    if (el) el.addEventListener('animationend', onAnimEnd);

    return () => {
      clearInterval(msgTimer);
      clearInterval(puffTimer);
      clearTimeout(safety);
      if (el) el.removeEventListener('animationend', onAnimEnd);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (removed) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-end justify-center overflow-hidden
        transition-opacity duration-500
        ${hidden ? 'opacity-0 invisible pointer-events-none' : 'opacity-100'}`}
      style={{ background: 'radial-gradient(ellipse at 50% 100%, #0F1A2E 0%, #0A0E16 65%)' }}
    >
      <div className="absolute inset-0 stars-bg" />

      <div className="absolute top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-center font-mono text-[13px] text-inkdim whitespace-nowrap">
        {messages[statusIdx]}
      </div>

      <div className="absolute left-0 right-0 bottom-0 h-0.5 bg-line shadow-[0_0_16px_2px_rgba(91,141,239,0.35)]">
        <div className="absolute left-0 right-0 bottom-0 h-[70px] bg-gradient-to-t from-b2/10 to-transparent" />
      </div>

      <div className="relative w-full max-w-[120px] h-[60vh] flex items-end justify-center">
        <div className="relative animate-kfrocket" ref={rocketRef}>
          <RocketSVG />
          <div
            className="absolute left-1/2 top-full -translate-x-1/2 w-4 h-[26px] rounded-b-full blur-[0.4px] animate-kfflame"
            style={{ background: 'radial-gradient(ellipse at 50% 0%, #FFF3B0 0%, #FFA83D 40%, #E4372E 72%, transparent 85%)' }}
          />
          {puffs.map(p => (
            <div
              key={p.id}
              className="absolute -bottom-1 rounded-full bg-inkdim/35 puff pointer-events-none"
              style={{ width: p.size, height: p.size, left: `calc(50% + ${p.left}px)`, '--px': `${p.px}px` }}
            />
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={finish}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 font-mono text-xs text-inkdim
          bg-transparent border border-line rounded-full px-4 py-2 cursor-pointer opacity-0
          animate-kfskipin transition-colors hover:text-b2 hover:border-b2"
      >
        skip_intro →
      </button>
    </div>
  );
}
