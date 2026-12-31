import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { COMMUNITY_IMPACT } from '../data/portfolio';
import { Reveal, SectionHeading } from './MotionPrimitives';

export function Impact() {
  return (
    <section id="impact" className="mt-20 border-t border-line pt-10 sm:mt-24 sm:pt-12">
      <SectionHeading
        index="06 / COMMUNITY IMPACT"
        title="Creating Impact."
        italicAccent="Together."
        subtitle="Milestones from building AI Geeks Chennai, creating learning experiences, and bringing technology communities together."
      />

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {COMMUNITY_IMPACT.map((milestone, index) => (
          <Reveal key={milestone.id} delay={index * 0.04}>
            <motion.article
              whileHover={{ y: -2 }}
              className="h-full rounded-xl border border-line bg-surface p-5 transition-colors hover:border-line-strong sm:p-6"
            >
              <div>
                <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
                <p className="mt-4 font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink-muted">
                  {milestone.label}
                </p>
                <h3 className="mt-1 font-display text-[16px] font-bold leading-snug text-ink">
                  {milestone.value}
                </h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-ink-secondary">
                  {milestone.description}
                </p>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>

      <a
        href="#community"
        className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-semibold text-accent transition-colors hover:text-ink"
      >
        Explore the AI Geeks community
        <ArrowUpRight className="h-3.5 w-3.5" />
      </a>
    </section>
  );
}
