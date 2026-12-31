import {
  Award,
  BookOpen,
  BriefcaseBusiness,
  Download,
  Github,
  Home,
  Linkedin,
  Mail,
  MapPin,
  Mic2,
  Users,
  Wrench,
} from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';

interface SidebarProps {
  onNotify: (message: string) => void;
}

const NAV_ITEMS = [
  { label: 'Overview', href: '#top', icon: Home },
  { label: 'About', href: '#about', icon: Users },
  { label: 'Skills', href: '#skills', icon: Wrench },
  { label: 'Experience & Education', href: '#experience', icon: BriefcaseBusiness },
  { label: 'Articles', href: '#writing', icon: BookOpen },
  { label: 'Leadership', href: '#community', icon: Users },
  { label: 'Speaking', href: '#speaking', icon: Mic2 },
  { label: 'Certifications', href: '#certifications', icon: Award },
  { label: 'Contact', href: '#contact', icon: Mail },
];

export function Sidebar({ onNotify }: SidebarProps) {
  const resumeUrl = PORTFOLIO_PROFILE.resumeUrl;
  const email = PORTFOLIO_PROFILE.social.email;

  return (
    <aside className="self-start rounded-2xl border border-line bg-surface p-4 shadow-sm sm:p-5 lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto">
      <div className="flex items-center gap-3 lg:flex-col lg:items-start">
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-line bg-surface-elevated sm:h-[4.5rem] sm:w-[4.5rem] lg:h-24 lg:w-24">
          {PORTFOLIO_PROFILE.profileImageUrl ? (
            <img
              src={PORTFOLIO_PROFILE.profileImageUrl}
              alt={PORTFOLIO_PROFILE.profileImageAlt}
              className="h-full w-full object-cover object-top"
              fetchPriority="high"
            />
          ) : (
            <div className="flex h-full items-center justify-center font-display text-2xl font-bold text-accent">
              {PORTFOLIO_PROFILE.monogram}
            </div>
          )}
        </div>

        <div className="min-w-0">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-ink hover:text-accent sm:text-xl lg:text-2xl"
          >
            {PORTFOLIO_PROFILE.name}
          </a>
          <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary lg:mt-1">
            {PORTFOLIO_PROFILE.roleLabel}
          </p>
          <p className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] text-ink-muted">
            <MapPin className="h-3 w-3 text-accent-blue" aria-hidden="true" />
            {PORTFOLIO_PROFILE.location}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 border-b border-line pb-4 lg:mt-5">
        <a
          href={PORTFOLIO_PROFILE.social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink-secondary transition-colors hover:border-accent/40 hover:text-accent"
        >
          <Linkedin className="h-4 w-4" />
        </a>
        {PORTFOLIO_PROFILE.social.github && (
          <a
            href={PORTFOLIO_PROFILE.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink-secondary transition-colors hover:border-accent/40 hover:text-accent"
          >
            <Github className="h-4 w-4" />
          </a>
        )}
        {PORTFOLIO_PROFILE.social.medium && (
          <a
            href={PORTFOLIO_PROFILE.social.medium}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Medium profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink-secondary transition-colors hover:border-accent/40 hover:text-accent"
          >
            <BookOpen className="h-4 w-4" />
          </a>
        )}
        {email ? (
          <a
            href={`mailto:${email}`}
            aria-label="Email Crystal Darling"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink-secondary transition-colors hover:border-accent/40 hover:text-accent"
          >
            <Mail className="h-4 w-4" />
          </a>
        ) : (
          <button
            type="button"
            onClick={() => onNotify('A public email address has not been added yet.')}
            aria-label="Email address not provided"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink-muted transition-colors hover:text-accent"
          >
            <Mail className="h-4 w-4" />
          </button>
        )}
      </div>

      <nav aria-label="Quick navigation" className="-mx-4 mt-3 overflow-x-auto px-4 lg:mx-0 lg:mt-5 lg:overflow-visible lg:px-0">
        <ul className="flex w-max gap-1 lg:w-full lg:flex-col">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-9 items-center gap-2 rounded-lg px-2.5 text-xs font-medium text-ink-secondary transition-colors hover:bg-surface-elevated hover:text-accent lg:flex lg:w-full"
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-4 flex gap-2 border-t border-line pt-4 lg:flex-col">
        {resumeUrl ? (
          <a
            href={resumeUrl}
            download="Crystal-Darling-Resume.pdf"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-accent px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-accent-strong"
          >
            <Download className="h-3.5 w-3.5" />
            Download Resume
          </a>
        ) : (
          <button
            type="button"
            onClick={() =>
              onNotify('No resume PDF is available yet. Add the file and set resumeUrl in src/data/portfolio.ts.')
            }
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-accent px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-accent-strong"
          >
            <Download className="h-3.5 w-3.5" />
            Download Resume
          </button>
        )}
        <a
          href="#contact"
          className="inline-flex flex-1 items-center justify-center rounded-lg border border-line px-3 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-accent/40 hover:text-accent"
        >
          Contact Me
        </a>
      </div>
    </aside>
  );
}
