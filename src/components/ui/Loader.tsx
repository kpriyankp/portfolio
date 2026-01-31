import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const duration = 2500; // 2.5 seconds loading
    const interval = 50;
    const increment = 100 / (duration / interval);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment + Math.random() * 2;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsComplete(true);
            setTimeout(onComplete, 500);
          }, 300);
          return 100;
        }
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Background grid effect */}
          <div className="absolute inset-0 opacity-10">
            <div 
              className="h-full w-full"
              style={{
                backgroundImage: `
                  linear-gradient(hsl(var(--primary) / 0.1) 1px, transparent 1px),
                  linear-gradient(90deg, hsl(var(--primary) / 0.1) 1px, transparent 1px)
                `,
                backgroundSize: '50px 50px',
              }}
            />
          </div>

          {/* Glowing orb */}
          <motion.div
            className="relative mb-12"
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <div className="h-24 w-24 rounded-full border-2 border-primary/50 bg-gradient-to-br from-primary/20 to-accent/20" />
            <div className="absolute inset-2 rounded-full border border-primary/30 bg-gradient-to-tr from-accent/10 to-primary/10" />
            <div className="absolute inset-4 rounded-full bg-primary/5" />
            
            {/* Orbiting dots */}
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="absolute h-2 w-2 rounded-full bg-primary"
                style={{
                  top: '50%',
                  left: '50%',
                  marginTop: -4,
                  marginLeft: -4,
                }}
                animate={{
                  x: [
                    Math.cos((i * 2 * Math.PI) / 3) * 50,
                    Math.cos((i * 2 * Math.PI) / 3 + Math.PI) * 50,
                    Math.cos((i * 2 * Math.PI) / 3) * 50,
                  ],
                  y: [
                    Math.sin((i * 2 * Math.PI) / 3) * 50,
                    Math.sin((i * 2 * Math.PI) / 3 + Math.PI) * 50,
                    Math.sin((i * 2 * Math.PI) / 3) * 50,
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: i * 0.2,
                }}
              />
            ))}
          </motion.div>

          {/* Loading text */}
          <motion.div
            className="mb-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="mb-2 text-2xl font-bold tracking-wider text-primary text-glow-cyan">
              INITIALIZING
            </h2>
            <p className="font-mono text-sm text-muted-foreground">
              Tech City Loading...
            </p>
          </motion.div>

          {/* Progress bar */}
          <div className="w-64">
            <div className="mb-2 flex justify-between font-mono text-xs text-muted-foreground">
              <span>Loading assets</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-1 overflow-hidden rounded-full bg-muted">
              <motion.div
                className="h-full bg-gradient-to-r from-primary via-accent to-primary"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                style={{
                  boxShadow: '0 0 10px hsl(var(--primary))',
                }}
              />
            </div>
          </div>

          {/* Status messages */}
          <motion.div
            className="mt-8 font-mono text-xs text-muted-foreground/50"
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            {progress < 30 && '> Connecting to data streams...'}
            {progress >= 30 && progress < 60 && '> Building holographic displays...'}
            {progress >= 60 && progress < 90 && '> Activating neon grid...'}
            {progress >= 90 && '> Systems ready.'}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
