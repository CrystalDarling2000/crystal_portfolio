import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, FileText, Github, Linkedin, MapPin } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';

const intro = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: 'easeOut' as const },
  },
};

export function Hero() {
  return (
    <motion.section
      id="top"
      initial="hidden"
      animate="visible"
      className="border-b border-line pb-9 pt-2 sm:pb-11"
    >
      <motion.p
        variants={intro}
        className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-blue"
      >
        {PORTFOLIO_PROFILE.tagline}
      </motion.p>

      <motion.h1
        variants={intro}
        className="mt-4 font-display text-3xl font-bold leading-tight tracking-[-0.035em] text-ink sm:text-4xl lg:text-[2.75rem]"
      >
        AI Engineer
      </motion.h1>
      <motion.p
        variants={intro}
        className="mt-1.5 font-display text-lg font-semibold text-accent sm:text-xl"
      >
        Community Leader <span className="px-1 text-ink-muted">|</span> Technical Speaker
      </motion.p>

      <motion.p
        variants={intro}
        className="mt-5 max-w-3xl text-[15px] leading-7 text-ink-secondary sm:text-base"
      >
        Building intelligent solutions, exploring emerging AI technologies, and creating
        opportunities through technology communities.
      </motion.p>

      <motion.p
        variants={intro}
        className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted"
      >
        <MapPin className="h-3.5 w-3.5 text-accent-blue" aria-hidden="true" />
        {PORTFOLIO_PROFILE.location}
        <span className="px-1 text-line-strong">|</span>
        Lead Organizer, AI Geeks Chennai
      </motion.p>

      <motion.div variants={intro} className="mt-6 flex flex-wrap gap-2.5">
        <a
          href="#writing"
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-strong"
        >
          Explore Articles
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent/50 hover:text-accent"
        >
          Contact Me
        </a>
      </motion.div>

      <motion.div variants={intro} className="mt-3 flex flex-wrap gap-2">
        <a
          href={PORTFOLIO_PROFILE.social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-accent/40 hover:text-accent"
        >
          <Linkedin className="h-4 w-4" aria-hidden="true" />
          Connect on LinkedIn
        </a>
        {PORTFOLIO_PROFILE.social.github && (
          <a
            href={PORTFOLIO_PROFILE.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-accent/40 hover:text-accent"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            GitHub
          </a>
        )}
        {PORTFOLIO_PROFILE.social.medium && (
          <a
            href={PORTFOLIO_PROFILE.social.medium}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-accent/40 hover:text-accent"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            Medium
          </a>
        )}
        {PORTFOLIO_PROFILE.resumeUrl && (
          <a
            href={PORTFOLIO_PROFILE.resumeUrl}
            download="Crystal-Darling-Resume.pdf"
            aria-label="Download Crystal Darling's resume PDF"
            className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-accent/40 hover:text-accent"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            Resume
          </a>
        )}
      </motion.div>
    </motion.section>
  );
}
