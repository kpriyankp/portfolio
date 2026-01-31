import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Project } from '@/data/projects';

interface ProjectCardProps {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}

export default function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    
    const rotateXValue = (mouseY / (rect.height / 2)) * -10;
    const rotateYValue = (mouseX / (rect.width / 2)) * 10;
    
    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const colorClasses = {
    cyan: 'from-primary/20 to-primary/5 border-primary/30 hover:border-primary/60',
    magenta: 'from-accent/20 to-accent/5 border-accent/30 hover:border-accent/60',
    orange: 'from-neon-orange/20 to-neon-orange/5 border-neon-orange/30 hover:border-neon-orange/60',
    purple: 'from-secondary/20 to-secondary/5 border-secondary/30 hover:border-secondary/60',
    green: 'from-neon-green/20 to-neon-green/5 border-neon-green/30 hover:border-neon-green/60',
  };

  const glowColors = {
    cyan: 'shadow-primary/20 hover:shadow-primary/40',
    magenta: 'shadow-accent/20 hover:shadow-accent/40',
    orange: 'shadow-neon-orange/20 hover:shadow-neon-orange/40',
    purple: 'shadow-secondary/20 hover:shadow-secondary/40',
    green: 'shadow-neon-green/20 hover:shadow-neon-green/40',
  };

  return (
    <motion.div
      ref={cardRef}
      className={`group relative cursor-pointer overflow-hidden rounded-xl border bg-gradient-to-br p-6 backdrop-blur-sm transition-all duration-300 ${colorClasses[project.color]} shadow-lg ${glowColors[project.color]}`}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(project)}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Icon */}
      <div className="mb-4 text-4xl" style={{ transform: 'translateZ(30px)' }}>
        {project.icon}
      </div>

      {/* Title */}
      <h3 
        className="mb-2 text-lg font-semibold text-foreground transition-colors group-hover:text-primary"
        style={{ transform: 'translateZ(20px)' }}
      >
        {project.shortTitle}
      </h3>

      {/* Description */}
      <p 
        className="mb-4 text-sm text-muted-foreground line-clamp-2"
        style={{ transform: 'translateZ(15px)' }}
      >
        {project.description}
      </p>

      {/* Technologies */}
      <div 
        className="flex flex-wrap gap-2"
        style={{ transform: 'translateZ(10px)' }}
      >
        {project.technologies.slice(0, 3).map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-muted/50 px-2 py-1 font-mono text-xs text-muted-foreground"
          >
            {tech}
          </span>
        ))}
        {project.technologies.length > 3 && (
          <span className="rounded-full bg-muted/50 px-2 py-1 font-mono text-xs text-muted-foreground">
            +{project.technologies.length - 3}
          </span>
        )}
      </div>

      {/* View more indicator */}
      <div 
        className="absolute bottom-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary opacity-0 transition-opacity group-hover:opacity-100"
        style={{ transform: 'translateZ(25px)' }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path
            d="M5 12h14M12 5l7 7-7 7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Hover glow effect */}
      <div className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity group-hover:opacity-100">
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-primary/5 to-transparent" />
      </div>
    </motion.div>
  );
}
