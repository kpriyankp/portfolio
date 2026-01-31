import { motion, AnimatePresence } from 'framer-motion';
import { SECTIONS, SectionId } from '@/lib/constants';

interface OverlayProps {
  currentSection: number;
  scrollProgress: number;
}

export default function Overlay({ currentSection, scrollProgress }: OverlayProps) {
  const section = SECTIONS[currentSection];
  
  // Calculate if we're in the middle of a transition
  const sectionSize = 1 / (SECTIONS.length - 1);
  const sectionStart = currentSection * sectionSize;
  const progressInSection = (scrollProgress - sectionStart) / sectionSize;
  const isTransitioning = progressInSection > 0.4 && progressInSection < 0.6;

  return (
    <div className="pointer-events-none fixed inset-0 z-20">
      {/* Section title overlay */}
      <AnimatePresence mode="wait">
        <motion.div
          key={section.id}
          className="absolute left-8 top-1/2 -translate-y-1/2 md:left-16"
          initial={{ opacity: 0, x: -50 }}
          animate={{ 
            opacity: isTransitioning ? 0.3 : 1, 
            x: 0 
          }}
          exit={{ opacity: 0, x: 50 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <motion.span
            className="mb-2 block font-mono text-xs uppercase tracking-widest text-primary/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {section.subtitle}
          </motion.span>
          <motion.h1
            className="text-4xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
          >
            <span className="text-glow-cyan">{section.title}</span>
          </motion.h1>
          
          {/* Decorative line */}
          <motion.div
            className="mt-4 h-0.5 bg-gradient-to-r from-primary via-accent to-transparent"
            initial={{ width: 0 }}
            animate={{ width: '200px' }}
            transition={{ delay: 0.3, duration: 0.5 }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Section number indicator */}
      <div className="absolute bottom-8 left-8 md:bottom-16 md:left-16">
        <div className="flex items-center gap-3">
          <span className="font-mono text-5xl font-bold text-primary/20 md:text-7xl">
            {String(currentSection + 1).padStart(2, '0')}
          </span>
          <div className="h-12 w-px bg-gradient-to-b from-primary/50 to-transparent" />
          <span className="font-mono text-xs text-muted-foreground">
            / {String(SECTIONS.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Scroll hint on intro */}
      <AnimatePresence>
        {currentSection === 0 && scrollProgress < 0.05 && (
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ delay: 1 }}
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                className="mx-auto text-primary"
              >
                <path
                  d="M12 5v14M5 12l7 7 7-7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>
            <span className="mt-2 block font-mono text-xs text-muted-foreground">
              Scroll to explore
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
