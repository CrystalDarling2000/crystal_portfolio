import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Cpu } from 'lucide-react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({ children, className = '', delay = 0, y = 18 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-48px' }}
      transition={{ type: 'spring', stiffness: 120, damping: 22, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  title: string;
  italicAccent?: string;
  subtitle?: string;
  index?: string;
  className?: string;
  action?: ReactNode;
}

export function SectionHeading({
  title,
  italicAccent,
  subtitle,
  index,
  className = '',
  action,
}: SectionHeadingProps) {
  return (
    <Reveal className={`flex flex-col gap-2 ${className}`}>
      {index && (
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
          {index}
        </span>
      )}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-ink leading-[1.15]">
          {title}
          {italicAccent && (
            <>
              {' '}
              <span className="font-editorial italic font-normal text-[1.18em] tracking-[0.005em] text-accent">
                {italicAccent}
              </span>
            </>
          )}
        </h2>
        {action}
      </div>
      {subtitle && (
        <p className="text-[14.5px] sm:text-[15px] text-ink-secondary leading-[1.7] max-w-2xl mt-1">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}

interface CoverArtworkProps {
  variant: 'agents' | 'rag' | 'automation' | 'research' | 'learning' | 'grid' | 'orbits' | 'bars' | 'spark' | 'dots';
  imageUrl?: string | null;
  imageAlt?: string;
  label?: string;
  className?: string;
}

export function CoverArtwork({
  imageUrl,
  imageAlt = '',
  label,
  className = '',
}: CoverArtworkProps) {
  if (imageUrl) {
    return (
      <div className={`relative overflow-hidden bg-surface-elevated ${className}`}>
        <img
          src={imageUrl}
          alt={imageAlt}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>
    );
  }

  return (
    <div
      className={`flex items-center justify-center bg-surface-elevated ${className}`}
    >
      <Cpu className="h-8 w-8 text-accent/35" strokeWidth={1.4} aria-hidden="true" />
      {label && <span className="sr-only">{label}</span>}
    </div>
  );
}
