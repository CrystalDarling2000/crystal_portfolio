import { Brain, Cloud, Code2, Database, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolio';
import { Reveal, SectionHeading } from './MotionPrimitives';

const CATEGORY_ICONS: Record<SkillCategory['icon'], typeof Brain> = {
  brain: Brain,
  code: Code2,
  wrench: Wrench,
  cloud: Cloud,
  database: Database,
};

export function Skills() {
  return (
    <section id="skills" className="mt-20 border-t border-line pt-10 sm:mt-24 sm:pt-12">
      <SectionHeading
        index="02 / STACK"
        title="Technical"
        italicAccent="Skills."
        subtitle="Tools, frameworks, and platforms I use across AI engineering, development, cloud, and automation."
      />

      <div className="mt-8 space-y-3">
        {SKILL_CATEGORIES.map((category, idx) => {
          const Icon = CATEGORY_ICONS[category.icon];
          return (
            <Reveal key={category.id} delay={idx * 0.04}>
              <article className="rounded-xl bg-surface border border-line p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start gap-4 transition-colors hover:border-line-strong">
                <div className="sm:w-52 shrink-0 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-pill border border-line flex items-center justify-center text-accent shrink-0">
                    <Icon className="w-4 h-4" strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-[14px] text-ink leading-tight">
                      {category.title}
                    </h3>
                    <p className="font-mono text-[9.5px] text-ink-muted mt-0.5 uppercase tracking-[0.08em]">
                      {category.skills.length} tools
                    </p>
                  </div>
                </div>

                <ul className="flex-1 flex flex-wrap gap-1.5" aria-label={`${category.title} skills`}>
                  {category.skills.map((skill) => (
                    <li
                      key={`${category.id}-${skill}`}
                      className="px-2.5 py-1 rounded-md bg-pill border border-line text-[12px] font-medium text-ink-secondary hover:text-ink hover:border-accent/40 transition-colors"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
