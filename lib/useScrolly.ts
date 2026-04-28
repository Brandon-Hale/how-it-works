'use client';

import { useEffect, type RefObject } from 'react';

export function useScrolly(
  sectionRef: RefObject<HTMLElement | null>,
  stepsCount: number,
  onStep: (step: number) => void,
  dotsContainerRef?: RefObject<HTMLElement | null>,
): void {
  useEffect(() => {
    const sect = sectionRef.current;
    if (!sect) return;

    const dots = dotsContainerRef?.current
      ? Array.from(dotsContainerRef.current.querySelectorAll<HTMLElement>('.d'))
      : [];

    let last = -2;

    const compute = () => {
      const r = sect.getBoundingClientRect();
      const top = r.top;
      const totalH = sect.offsetHeight - window.innerHeight;
      if (top > 0) return -1;
      if (-top >= totalH) return stepsCount - 1;
      const t = -top / totalH;
      return Math.max(0, Math.min(stepsCount - 1, Math.floor(t * stepsCount + 0.05)));
    };

    const update = () => {
      const s = compute();
      if (s === last) return;
      last = s;
      if (s >= 0) {
        onStep(s);
        dots.forEach((d, i) => d.classList.toggle('on', i <= s));
      }
    };

    document.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();

    return () => {
      document.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [sectionRef, stepsCount, onStep, dotsContainerRef]);
}
