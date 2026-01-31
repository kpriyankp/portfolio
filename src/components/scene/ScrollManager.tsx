import { useEffect, useRef, ReactNode } from 'react';
import { SECTIONS } from '@/lib/constants';

interface ScrollManagerProps {
  children: ReactNode;
}

export default function ScrollManager({ children }: ScrollManagerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Set up the scroll container height based on number of sections
    // Each section takes 100vh of scroll space
    if (containerRef.current) {
      const totalHeight = SECTIONS.length * 100;
      containerRef.current.style.height = `${totalHeight}vh`;
    }
  }, []);

  return (
    <div ref={containerRef} className="relative">
      {children}
    </div>
  );
}
