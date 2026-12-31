import { ArrowUpRight, CalendarDays, CheckCircle2, Users } from 'lucide-react';
import { COMMUNITY_SECTION } from '../data/portfolio';
import { Reveal, SectionHeading } from './MotionPrimitives';

interface CommunityProps {
  onNotify: (message: string) => void;
}

export function Community({ onNotify }: CommunityProps) {
  const handleExplore = () => {
    if (COMMUNITY_SECTION.exploreUrl) {
      window.open(COMMUNITY_SECTION.exploreUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    onNotify('The AI Geeks Chennai website link has not been provided yet.');
  };

  return (
    <section id="community" className="mt-20 border-t border-line pt-10 sm:mt-24 sm:pt-12">
      <SectionHeading
        index="05 / LEADERSHIP & COMMUNITY"
        title="Building Communities,"
        italicAccent="Creating Opportunities."
      />

      <Reveal delay={0.05} className="mt-7">
        <article className="rounded-xl border border-line bg-surface p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-surface-elevated px-2.5 py-1.5 text-xs font-semibold text-accent">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              {COMMUNITY_SECTION.role}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              Since {COMMUNITY_SECTION.since}
            </span>
          </div>

          <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
            {COMMUNITY_SECTION.organization}
          </h3>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-ink-secondary">
            {COMMUNITY_SECTION.description}
          </p>

          <ul className="mt-5 grid gap-2 sm:grid-cols-2" aria-label="Community leadership activities">
            {COMMUNITY_SECTION.activities.map((activity) => (
              <li key={activity} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-blue" aria-hidden="true" />
                <span>{activity}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t border-line pt-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-ink-muted">
              Industry collaborators
            </p>
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {COMMUNITY_SECTION.partners.map((partner) => (
                <li
                  key={partner}
                  className="rounded-md border border-line bg-surface-elevated px-2.5 py-1 text-xs text-ink-secondary"
                >
                  {partner}
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={handleExplore}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-accent-strong"
          >
            Explore AI Geeks Chennai
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </article>
      </Reveal>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {COMMUNITY_SECTION.milestones.map((milestone, idx) => (
          <Reveal key={milestone.title} delay={idx * 0.04}>
            <article className="h-full rounded-xl border border-line bg-surface p-4 sm:p-5">
              {milestone.date && (
                <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-accent-blue">
                  {milestone.date}
                </span>
              )}
              <h3 className="mt-1 font-display text-sm font-bold text-ink">
                {milestone.title}
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink-secondary">
                {milestone.description}
              </p>
            </article>
          </Reveal>
        ))}
      </div>

    </section>
  );
}
