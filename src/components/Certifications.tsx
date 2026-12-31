import { ArrowUpRight, BadgeCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolio';
import { Reveal, SectionHeading } from './MotionPrimitives';

const BADGE_ORDER = [
  'atlassian-itsm',
  'sn-cad',
  'sn-csa',
  'aws-ccp',
  'aws-saa',
];

export function Certifications() {
  const badges = [...CERTIFICATIONS]
    .filter((cert) => cert.logoUrl)
    .sort((a, b) => BADGE_ORDER.indexOf(a.id) - BADGE_ORDER.indexOf(b.id));

  return (
    <section id="certifications" className="mt-20 border-t border-line pt-10 sm:mt-24 sm:pt-12">
      <SectionHeading
        index="06 / CREDENTIALS"
        title="Certifications"
        italicAccent="& Foundations"
      />

      <div className="mt-7 grid auto-rows-fr gap-3 sm:grid-cols-2">
        {CERTIFICATIONS.map((cert, idx) => (
          <Reveal key={cert.id} delay={idx * 0.03}>
            <article className="flex h-full min-h-[120px] items-start gap-3 rounded-xl border border-line bg-surface p-4 shadow-sm transition-colors hover:border-line-strong">
              <div className="flex w-full items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-elevated font-mono text-[10px] font-bold text-accent">
                  {cert.issuerCode}
                </span>
                <div className="flex min-w-0 flex-1 items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-[13.5px] font-semibold leading-snug text-ink">
                      {cert.title}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-[11.5px] text-ink-muted">
                      <BadgeCheck className="h-3 w-3 text-accent/80" />
                      <span>{cert.issuer}</span>
                    </p>
                    {cert.issueDate && (
                      <p className="mt-1 font-mono text-[10px] text-ink-muted">
                        Issued {cert.issueDate}
                      </p>
                    )}
                  </div>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verify ${cert.title}`}
                      className="mt-1 shrink-0 text-ink-muted transition-colors hover:text-accent"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 border-t border-line pt-8">
        <SectionHeading
          title="Certification Badges"
          italicAccent="& Achievements"
        />
        <ul
          aria-label="Certification badges"
          className="mt-5 flex gap-5 overflow-x-auto pb-3 sm:gap-6 xl:justify-between xl:overflow-visible"
        >
          {badges.map((badge, index) => (
            <li
              key={badge.id}
              className="flex h-36 w-36 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-surface"
            >
              <Reveal delay={index * 0.04}>
                {badge.logoUrl && (
                  <img
                    src={badge.logoUrl}
                    alt={`${badge.title} certification badge`}
                    loading="lazy"
                    decoding="async"
                    className={`h-32 w-32 object-contain transition-transform duration-200 ${
                      badge.id.startsWith('aws-')
                        ? 'scale-[1.6] hover:scale-[1.68]'
                        : 'scale-100 hover:scale-105'
                    }`}
                  />
                )}
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
