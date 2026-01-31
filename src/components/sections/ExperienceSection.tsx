import { motion } from 'framer-motion';
import { experiences } from '@/data/experience';

interface ExperienceSectionProps {
  isActive: boolean;
}

export default function ExperienceSection({ isActive }: ExperienceSectionProps) {
  return (
    <div className="pointer-events-auto flex min-h-screen items-center px-4 py-20 md:px-8">
      <div className="mx-auto max-w-4xl w-full">
        {/* Section header */}
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">
            Professional Journey
          </h2>
          <p className="mt-2 text-muted-foreground">
            Building experience one project at a time
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 top-0 h-full w-0.5 bg-gradient-to-b from-primary via-accent to-secondary md:left-1/2 md:-translate-x-1/2" />

          {experiences.map((exp, index) => {
            const isLeft = index % 2 === 0;
            const colorClasses = {
              cyan: 'border-primary/50 bg-primary/5',
              magenta: 'border-accent/50 bg-accent/5',
              orange: 'border-neon-orange/50 bg-neon-orange/5',
            };

            return (
              <motion.div
                key={exp.id}
                className={`relative mb-12 pl-12 md:w-1/2 md:pl-0 ${
                  isLeft ? 'md:pr-12' : 'md:ml-auto md:pl-12'
                }`}
                initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                {/* Timeline dot */}
                <div
                  className={`absolute left-2 top-6 h-4 w-4 rounded-full border-4 ${
                    exp.color === 'cyan'
                      ? 'border-primary bg-background'
                      : exp.color === 'magenta'
                      ? 'border-accent bg-background'
                      : 'border-neon-orange bg-background'
                  } md:left-auto ${isLeft ? 'md:-right-2' : 'md:-left-2'}`}
                />

                {/* Card */}
                <div
                  className={`rounded-xl border p-6 backdrop-blur-sm ${colorClasses[exp.color]}`}
                >
                  {/* Duration badge */}
                  <span className="mb-3 inline-block rounded-full bg-muted/50 px-3 py-1 font-mono text-xs text-muted-foreground">
                    {exp.duration}
                  </span>

                  {/* Company & Role */}
                  <h3 className="text-xl font-bold text-foreground">
                    {exp.company}
                  </h3>
                  <p
                    className={`font-mono text-sm ${
                      exp.color === 'cyan'
                        ? 'text-primary'
                        : exp.color === 'magenta'
                        ? 'text-accent'
                        : 'text-neon-orange'
                    }`}
                  >
                    {exp.role}
                  </p>

                  {/* Description */}
                  <p className="mt-3 text-sm text-muted-foreground">
                    {exp.description}
                  </p>

                  {/* Highlights */}
                  <ul className="mt-4 space-y-2">
                    {exp.highlights.slice(0, 4).map((highlight, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-foreground/80"
                      >
                        <span
                          className={`mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full ${
                            exp.color === 'cyan'
                              ? 'bg-primary'
                              : exp.color === 'magenta'
                              ? 'bg-accent'
                              : 'bg-neon-orange'
                          }`}
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  {/* Technologies */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded bg-muted/50 px-2 py-0.5 font-mono text-xs text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
