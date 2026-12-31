import { ArrowUpRight, BriefcaseBusiness, GraduationCap, Linkedin } from 'lucide-react';
import {
  EDUCATION_TIMELINE,
  PORTFOLIO_PROFILE,
  PROFESSIONAL_EXPERIENCE,
} from '../data/portfolio';
import { Reveal, SectionHeading } from './MotionPrimitives';

export function Timeline() {
  return (
    <section id="experience" className="mt-20 border-t border-line pt-10 sm:mt-24 sm:pt-12">
      <SectionHeading
        index="03 / EXPERIENCE & EDUCATION"
        title="Professional Journey"
        italicAccent="& Education."
        subtitle="Experience and academic history, newest first."
        action={
          <a
            href={PORTFOLIO_PROFILE.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-accent/40 hover:text-accent"
          >
            <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
            LinkedIn
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        }
      />

      <div className="mt-7">
        <h3 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.13em] text-ink-muted">
          Experience
        </h3>
        <ol className="ml-2 space-y-3 border-l border-line">
          {PROFESSIONAL_EXPERIENCE.map((experience, index) => (
            <li key={experience.id} className="relative pl-5">
              <span
                className="absolute -left-[5px] top-5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-canvas"
                aria-hidden="true"
              />
              <Reveal delay={index * 0.04}>
                <article className="rounded-xl border border-line bg-surface p-4 sm:p-5">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-elevated text-accent">
                        <BriefcaseBusiness className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h4 className="font-display text-sm font-bold text-ink">
                          {experience.title}
                        </h4>
                        <p className="mt-0.5 text-xs text-ink-secondary">
                          {experience.company && `${experience.company} · `}
                          {experience.employmentType}
                        </p>
                        {experience.location && (
                          <p className="mt-1 text-[11px] text-ink-muted">
                            {experience.location}
                          </p>
                        )}
                      </div>
                    </div>
                    <p className="shrink-0 text-xs text-ink-muted sm:pt-1">
                      {experience.period}
                      <span className="ml-2 text-ink-muted/75">· {experience.duration}</span>
                    </p>
                  </div>

                  {experience.skills.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-1.5 sm:ml-12">
                      {experience.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-md border border-line bg-surface-elevated px-2 py-1 text-[11px] text-ink-secondary"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-7">
        <h3 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.13em] text-ink-muted">
          Education
        </h3>
        <ol className="ml-2 space-y-3 border-l border-line">
          {EDUCATION_TIMELINE.map((education, index) => (
            <li key={education.id} className="relative pl-5">
              <span
                className="absolute -left-[5px] top-5 h-2.5 w-2.5 rounded-full border-2 border-accent-blue bg-canvas"
                aria-hidden="true"
              />
              <Reveal delay={index * 0.04}>
                <article className="flex flex-col justify-between gap-3 rounded-xl border border-line bg-surface p-4 sm:flex-row sm:items-start sm:p-5">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-elevated text-accent-blue">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h4 className="font-display text-sm font-bold leading-snug text-ink">
                        {education.degree}
                      </h4>
                      <p className="mt-1 text-xs text-ink-secondary">
                        {education.institution}
                      </p>
                      {education.details && (
                        <p className="mt-2 max-w-xl text-xs leading-relaxed text-ink-muted">
                          {education.details}
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="shrink-0 text-xs text-ink-muted sm:pt-1">
                    {education.period}
                  </span>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
