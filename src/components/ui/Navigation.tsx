import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SECTIONS } from '@/lib/constants';

interface NavigationProps {
  currentSection: number;
  onNavigate: (sectionIndex: number) => void;
  scrollProgress: number;
}

export default function Navigation({ currentSection, onNavigate, scrollProgress }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleNavigate = (index: number) => {
    onNavigate(index);
    setIsOpen(false);
  };

  return (
    <>
      {/* Top bar */}
      <header className="fixed left-0 right-0 top-0 z-40 p-4 md:p-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <a href="#" className="group flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary/30 bg-card/50 backdrop-blur-sm transition-all group-hover:border-primary group-hover:shadow-lg group-hover:shadow-primary/20">
                <span className="text-lg font-bold text-primary">PK</span>
              </div>
              <span className="hidden font-mono text-sm text-muted-foreground md:block">
                Priyank Kavathiya
              </span>
            </a>
          </motion.div>

          {/* Hamburger button */}
          <motion.button
            className="relative z-50 flex h-12 w-12 items-center justify-center rounded-lg border border-primary/30 bg-card/50 backdrop-blur-sm transition-all hover:border-primary hover:shadow-lg hover:shadow-primary/20"
            onClick={toggleMenu}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            <div className="flex flex-col gap-1.5">
              <motion.span
                className="block h-0.5 w-6 bg-primary"
                animate={{
                  rotate: isOpen ? 45 : 0,
                  y: isOpen ? 6 : 0,
                }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="block h-0.5 w-6 bg-primary"
                animate={{ opacity: isOpen ? 0 : 1 }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="block h-0.5 w-6 bg-primary"
                animate={{
                  rotate: isOpen ? -45 : 0,
                  y: isOpen ? -6 : 0,
                }}
                transition={{ duration: 0.2 }}
              />
            </div>
          </motion.button>
        </div>

        {/* Progress bar */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-muted/20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <motion.div
            className="h-full bg-gradient-to-r from-primary via-accent to-secondary"
            style={{ width: `${scrollProgress * 100}%` }}
          />
        </motion.div>
      </header>

      {/* Vertical section indicators */}
      <motion.nav
        className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3 md:right-6 md:flex"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8 }}
      >
        {SECTIONS.map((section, index) => (
          <button
            key={section.id}
            onClick={() => onNavigate(index)}
            className="group relative flex items-center justify-end"
            aria-label={`Go to ${section.title}`}
          >
            {/* Label on hover */}
            <span className="mr-3 origin-right scale-0 font-mono text-xs text-muted-foreground opacity-0 transition-all group-hover:scale-100 group-hover:opacity-100">
              {section.title}
            </span>
            
            {/* Dot indicator */}
            <div
              className={`h-2 w-2 rounded-full transition-all ${
                currentSection === index
                  ? 'scale-150 bg-primary shadow-lg shadow-primary/50'
                  : 'bg-muted-foreground/30 group-hover:bg-primary/50'
              }`}
            />
          </button>
        ))}
      </motion.nav>

      {/* Full screen menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex items-center justify-center bg-background/95 backdrop-blur-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-5">
              <div
                className="h-full w-full"
                style={{
                  backgroundImage: `
                    radial-gradient(circle at 25% 25%, hsl(var(--primary)) 0%, transparent 50%),
                    radial-gradient(circle at 75% 75%, hsl(var(--accent)) 0%, transparent 50%)
                  `,
                }}
              />
            </div>

            <nav className="relative z-10 flex flex-col items-center gap-6">
              {SECTIONS.map((section, index) => (
                <motion.button
                  key={section.id}
                  className={`group relative text-3xl font-bold tracking-tight transition-colors md:text-5xl ${
                    currentSection === index
                      ? 'text-primary'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                  onClick={() => handleNavigate(index)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <span className="relative">
                    {section.title}
                    {currentSection === index && (
                      <motion.span
                        className="absolute -left-4 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-primary"
                        layoutId="activeIndicator"
                      />
                    )}
                  </span>
                  
                  {/* Underline on hover */}
                  <span className="absolute -bottom-2 left-0 h-0.5 w-0 bg-gradient-to-r from-primary to-accent transition-all group-hover:w-full" />
                </motion.button>
              ))}
            </nav>

            {/* Contact info in menu */}
            <motion.div
              className="absolute bottom-8 text-center font-mono text-xs text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <p>Kpriyankp007@gmail.com</p>
              <p className="mt-1">+91 90330 56480</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
