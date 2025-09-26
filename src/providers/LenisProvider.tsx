import React, { createContext, useContext, useEffect, useRef } from 'react';
import Lenis from '@studio-freight/lenis';

type LenisApi = {
  scrollTo: (target: HTMLElement | string | number, options?: Partial<{ offset: number }>) => void;
};

const LenisContext = createContext<LenisApi | null>(null);
export const useLenis = () => useContext(LenisContext);

export const LenisProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      wheelMultiplier: 0.9,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const api: LenisApi = {
    scrollTo: (target, options) => {
      const lenis = lenisRef.current;
      if (!lenis) return;
      lenis.scrollTo(target, {
        offset: options?.offset ?? -72,
        duration: 1,
        easing: (x: number) => 1 - Math.pow(1 - x, 3),
      } as any);
    },
  };

  return <LenisContext.Provider value={api}>{children}</LenisContext.Provider>;
};
