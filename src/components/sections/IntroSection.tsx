import { motion, AnimatePresence } from 'framer-motion';
import { profile } from '@/data/experience';

interface IntroSectionProps {
  isActive: boolean;
}

export default function IntroSection({ isActive }: IntroSectionProps) {
  return (
    <div className="pointer-events-auto flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <AnimatePresence>
        {isActive && (
          <>
            {/* Greeting */}
            <motion.span
              className="mb-4 font-mono text-sm uppercase tracking-widest text-primary"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              Welcome to my digital space
            </motion.span>

            {/* Name */}
            <motion.h1
              className="mb-4 text-5xl font-bold tracking-tight text-foreground md:text-7xl lg:text-8xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <span className="text-glow-cyan">{profile.name}</span>
            </motion.h1>

            {/* Role with typewriter effect */}
            <motion.div
              className="relative overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <p className="font-mono text-lg text-muted-foreground md:text-xl">
                {profile.role}
              </p>
            </motion.div>

            {/* Tagline */}
            <motion.p
              className="mt-6 max-w-md text-muted-foreground/70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
            >
              {profile.tagline}
            </motion.p>

            {/* CTA indicators */}
            <motion.div
              className="mt-12 flex gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              <div className="flex items-center gap-2 text-xs text-muted-foreground/50">
                <div className="h-2 w-2 animate-pulse rounded-full bg-primary" />
                <span>Scroll to explore</span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
