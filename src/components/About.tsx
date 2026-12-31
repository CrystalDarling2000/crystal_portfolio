import { BookOpen, Cpu, Sparkles, Users } from 'lucide-react';
import { ABOUT_SECTION, type AboutHighlight } from '../data/portfolio';
import { Reveal, SectionHeading } from './MotionPrimitives';

const HIGHLIGHT_ICONS: Record<AboutHighlight['icon'], typeof Cpu> = {
  cpu: Cpu,
  users: Users,
  sparkles: Sparkles,
  book: BookOpen,
};

export function About() {
  return (
    <section id="about" className="mt-8 pt-0">
      <SectionHeading
        index="01 / ABOUT"
        title="About"
        italicAccent="Me."
      />

      <div className="mt-6 space-y-4 text-[15px] sm:text-[15.5px] text-ink-secondary leading-[1.78] max-w-2xl">
        {ABOUT_SECTION.paragraphs.map((paragraph, idx) => (
          <Reveal key={idx} delay={idx * 0.05}>
            <p>{paragraph}</p>
          </Reveal>
        ))}
      </div>

      <div className="mt-8 grid sm:grid-cols-2 gap-3.5">
        {ABOUT_SECTION.highlights.map((item, idx) => {
          const Icon = HIGHLIGHT_ICONS[item.icon];
          return (
            <Reveal key={item.title} delay={idx * 0.04}>
              <article className="group h-full rounded-xl bg-surface border border-line p-4 sm:p-5 flex items-start gap-3.5 transition-colors hover:border-line-strong">
                <span className="w-8 h-8 rounded-lg bg-pill border border-line flex items-center justify-center text-accent shrink-0 mt-0.5">
                  <Icon className="w-4 h-4" strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className="font-display font-bold text-[14.5px] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[13px] text-ink-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
