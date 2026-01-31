import { motion } from 'framer-motion';
import { skills, skillCategories } from '@/data/experience';

interface SkillsSectionProps {
  isActive: boolean;
}

export default function SkillsSection({ isActive }: SkillsSectionProps) {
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
            Technical Arsenal
          </h2>
          <p className="mt-2 text-muted-foreground">
            Tools and technologies I work with
          </p>
        </motion.div>

        {/* Skills by category */}
        <div className="space-y-10">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.15 }}
            >
              {/* Category header */}
              <div className="mb-4 flex items-center gap-3">
                <div
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                <h3 className="font-mono text-sm uppercase tracking-wider text-muted-foreground">
                  {category.name}
                </h3>
                <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
              </div>

              {/* Skills in category */}
              <div className="grid gap-3 sm:grid-cols-2">
                {skills
                  .filter((skill) => skill.category === category.id)
                  .map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      className="group relative overflow-hidden rounded-lg border border-border/50 bg-card/30 p-4 backdrop-blur-sm"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-foreground">
                          {skill.name}
                        </span>
                        <span className="font-mono text-xs text-muted-foreground">
                          {skill.level}%
                        </span>
                      </div>

                      {/* Progress bar */}
                      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted/50">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: category.color }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: 0.2 }}
                        />
                      </div>

                      {/* Hover glow */}
                      <div
                        className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-10"
                        style={{ backgroundColor: category.color }}
                      />
                    </motion.div>
                  ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional skills cloud */}
        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="mb-4 text-center font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Also familiar with
          </h3>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              'Git',
              'REST APIs',
              'JSON',
              'Excel VBA',
              'Data Modeling',
              'ETL',
              'Selenium',
              'BeautifulSoup',
              'Pandas',
              'Automation',
            ].map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-border/50 bg-muted/20 px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
