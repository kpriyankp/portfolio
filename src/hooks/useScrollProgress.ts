import { useState, useEffect, useCallback, useRef } from 'react';
import Lenis from 'lenis';
import { SECTIONS } from '@/lib/constants';

interface ScrollState {
  progress: number;           // 0-1 overall progress
  sectionIndex: number;       // Current section (0-5)
  sectionProgress: number;    // Progress within current section (0-1)
  direction: 'up' | 'down';   // Scroll direction
  velocity: number;           // Scroll velocity
}

export function useScrollProgress() {
  const [scrollState, setScrollState] = useState<ScrollState>({
    progress: 0,
    sectionIndex: 0,
    sectionProgress: 0,
    direction: 'down',
    velocity: 0,
  });
  
  const lenisRef = useRef<Lenis | null>(null);
  const lastScrollTop = useRef(0);

  const scrollToSection = useCallback((sectionIndex: number) => {
    if (lenisRef.current) {
      const targetProgress = sectionIndex / (SECTIONS.length - 1);
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      const targetScroll = targetProgress * documentHeight;
      lenisRef.current.scrollTo(targetScroll, { duration: 1.5 });
    }
  }, []);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;

    function onScroll({ scroll, velocity }: { scroll: number; velocity: number }) {
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.min(1, Math.max(0, scroll / documentHeight));
      
      // Calculate section index and progress within section
      const totalSections = SECTIONS.length;
      const sectionSize = 1 / (totalSections - 1);
      const sectionIndex = Math.min(
        totalSections - 1,
        Math.floor(progress / sectionSize)
      );
      const sectionProgress = (progress - sectionIndex * sectionSize) / sectionSize;
      
      // Determine direction
      const direction = scroll > lastScrollTop.current ? 'down' : 'up';
      lastScrollTop.current = scroll;

      setScrollState({
        progress,
        sectionIndex,
        sectionProgress: Math.min(1, Math.max(0, sectionProgress)),
        direction,
        velocity,
      });
    }

    lenis.on('scroll', onScroll);

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return {
    ...scrollState,
    scrollToSection,
    lenis: lenisRef.current,
  };
}

export function useScrollTrigger(threshold = 0.5) {
  const [triggered, setTriggered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTriggered(true);
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return { ref, triggered };
}
