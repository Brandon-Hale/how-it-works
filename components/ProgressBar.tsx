'use client';

import { useEffect, useRef } from 'react';

export default function ProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const tick = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    };

    document.addEventListener('scroll', tick, { passive: true });
    tick();

    return () => document.removeEventListener('scroll', tick);
  }, []);

  return (
    <div
      ref={barRef}
      className="fixed top-0 left-0 h-[2px] z-[70] w-0 bg-accent"
      style={{ transition: 'width .1s linear' }}
      aria-hidden="true"
    />
  );
}
