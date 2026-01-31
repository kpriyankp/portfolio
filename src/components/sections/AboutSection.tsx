import { motion } from 'framer-motion';
import { profile } from '@/data/experience';

interface AboutSectionProps {
  isActive: boolean;
}

export default function AboutSection({ isActive }: AboutSectionProps) {
  return (
    <div className="pointer-events-auto flex min-h-screen items-center px-4 py-20 md:px-8">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-6 md:p-10"
        >
          {/* Profile header */}
          <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-center">
            {/* Avatar placeholder */}
            <div className="relative">
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-2 border-primary/30 bg-gradient-to-br from-primary/20 to-accent/20 text-4xl font-bold text-primary">
                PK
              </div>
              <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-background bg-neon-green" />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground md:text-3xl">
                {profile.name}
              </h2>
              <p className="font-mono text-sm text-primary">{profile.role}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                📍 {profile.location}
              </p>
            </div>
          </div>

          {/* Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              About Me
            </h3>
            <p className="text-lg leading-relaxed text-foreground/90">
              {profile.summary}
            </p>
          </motion.div>

          {/* Quick stats */}
          <motion.div
            className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            {[
              { label: 'Projects', value: '9+' },
              { label: 'Experience', value: '1+ Year' },
              { label: 'Technologies', value: '12+' },
              { label: 'Dashboards', value: '5+' },
            ].map((stat, index) => (
              <div
                key={stat.label}
                className="rounded-xl border border-border/50 bg-muted/30 p-4 text-center"
              >
                <div className="text-2xl font-bold text-primary">{stat.value}</div>
                <div className="font-mono text-xs text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Interests/Focus areas */}
          <motion.div
            className="mt-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Focus Areas
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                'Data Analytics',
                'Dashboard Design',
                'Process Automation',
                'Web Development',
                'ETL Pipelines',
                'Business Intelligence',
              ].map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-sm text-primary"
                >
                  {area}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
