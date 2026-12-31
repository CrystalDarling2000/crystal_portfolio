import { Award, Mic2, Users } from 'lucide-react';
import { SPEAKING_SECTION, type SpeakingItem } from '../data/portfolio';
import { Reveal, SectionHeading } from './MotionPrimitives';

const SPEAKING_ICONS: Record<SpeakingItem['icon'], typeof Mic2> = {
  mic: Mic2,
  users: Users,
  award: Award,
  message: Mic2,
  heart: Users,
};

export function Speaking() {
  return (
    <section id="speaking" className="mt-20 border-t border-line pt-10 sm:mt-24 sm:pt-12">
      <SectionHeading
        index="07 / SPEAKING & MENTORING"
        title="Sharing Knowledge."
        italicAccent="Empowering Innovators."
        subtitle={SPEAKING_SECTION.subtitle}
      />

      <div className="mt-6 grid gap-3 md:grid-cols-3">
        {SPEAKING_SECTION.items.map((item, index) => {
          const Icon = SPEAKING_ICONS[item.icon];
          return (
            <Reveal key={item.id} delay={index * 0.04}>
              <article className="h-full rounded-xl border border-line bg-surface p-5 transition-colors hover:border-line-strong">
                {item.imageUrl && (
                  <img
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="mb-4 aspect-[16/9] w-full rounded-lg object-cover"
                  />
                )}
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-surface-elevated text-accent">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.12em] text-accent-blue">
                  {item.tag}
                </p>
                <h3 className="mt-1 font-display text-base font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-ink-secondary">
                  {item.description}
                </p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
