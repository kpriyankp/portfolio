import { motion } from 'framer-motion';
import { profile } from '@/data/experience';

interface ContactSectionProps {
  isActive: boolean;
}

export default function ContactSection({ isActive }: ContactSectionProps) {
  return (
    <div className="pointer-events-auto flex min-h-screen items-center justify-center px-4 py-20 md:px-8">
      <div className="mx-auto max-w-2xl text-center">
        {/* Decorative element */}
        <motion.div
          className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          animate={{ 
            boxShadow: [
              '0 0 20px rgba(0, 212, 255, 0.3)',
              '0 0 40px rgba(0, 212, 255, 0.5)',
              '0 0 20px rgba(0, 212, 255, 0.3)',
            ]
          }}
          transition={{ 
            boxShadow: { duration: 2, repeat: Infinity },
            scale: { type: 'spring', damping: 15 }
          }}
        >
          <span className="text-4xl">🚀</span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          className="mb-4 text-3xl font-bold text-foreground md:text-5xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Let's Build Something{' '}
          <span className="text-glow-cyan text-primary">Amazing</span>
        </motion.h2>

        <motion.p
          className="mb-10 text-lg text-muted-foreground"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          I'm always open to discussing new projects, creative ideas, or
          opportunities to be part of your vision.
        </motion.p>

        {/* Contact cards */}
        <motion.div
          className="mb-10 grid gap-4 sm:grid-cols-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {/* Email */}
          <a
            href={`mailto:${profile.contact.email}`}
            className="group flex items-center gap-4 rounded-xl border border-primary/30 bg-card/50 p-5 backdrop-blur-sm transition-all hover:border-primary hover:bg-primary/5"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-2xl transition-transform group-hover:scale-110">
              ✉️
            </div>
            <div className="text-left">
              <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Email
              </div>
              <div className="font-medium text-foreground">
                {profile.contact.email}
              </div>
            </div>
          </a>

          {/* Phone */}
          <a
            href={`tel:${profile.contact.phone}`}
            className="group flex items-center gap-4 rounded-xl border border-accent/30 bg-card/50 p-5 backdrop-blur-sm transition-all hover:border-accent hover:bg-accent/5"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-2xl transition-transform group-hover:scale-110">
              📱
            </div>
            <div className="text-left">
              <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Phone
              </div>
              <div className="font-medium text-foreground">
                {profile.contact.phone}
              </div>
            </div>
          </a>
        </motion.div>

        {/* CTA Button */}
        <motion.a
          href={`mailto:${profile.contact.email}?subject=Let's Connect!`}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-8 py-4 font-semibold text-primary-foreground transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary/30"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span>Get in Touch</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 12h14M12 5l7 7-7 7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.a>

        {/* Footer note */}
        <motion.p
          className="mt-12 font-mono text-xs text-muted-foreground/50"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          Designed & Built with ❤️ by Priyank Kavathiya
        </motion.p>
      </div>
    </div>
  );
}
