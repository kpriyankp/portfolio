import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '@/data/projects';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  const colorClasses = {
    cyan: 'text-primary border-primary/50',
    magenta: 'text-accent border-accent/50',
    orange: 'text-neon-orange border-neon-orange/50',
    purple: 'text-secondary border-secondary/50',
    green: 'text-neon-green border-neon-green/50',
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-background/80 backdrop-blur-md"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            className="relative z-10 max-h-[80vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-card p-6 shadow-2xl md:p-8"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              aria-label="Close modal"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M18 6L6 18M6 6l12 12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            {/* Icon and title */}
            <div className="mb-6 flex items-start gap-4">
              <div className="text-5xl">{project.icon}</div>
              <div>
                <h2 className={`text-2xl font-bold ${colorClasses[project.color]}`}>
                  {project.title}
                </h2>
                <p className="mt-1 text-muted-foreground">
                  {project.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="mb-2 font-mono text-sm uppercase tracking-wider text-muted-foreground">
                Overview
              </h3>
              <p className="text-foreground/90 leading-relaxed">
                {project.details}
              </p>
            </div>

            {/* Technologies */}
            <div className="mb-6">
              <h3 className="mb-3 font-mono text-sm uppercase tracking-wider text-muted-foreground">
                Technologies Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className={`rounded-full border px-3 py-1.5 text-sm ${colorClasses[project.color]} bg-transparent`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Decorative bottom gradient */}
            <div className="mt-8 h-1 w-full overflow-hidden rounded-full bg-muted">
              <motion.div
                className="h-full bg-gradient-to-r from-primary via-accent to-secondary"
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.5, delay: 0.2 }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
