import { ArrowUpRight } from 'lucide-react';
import type { MediumArticle } from '../data/portfolio';

interface MediumArticleCardProps {
  article: MediumArticle;
}

function formatPublishedAt(date: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
}

export function MediumArticleCard({ article }: MediumArticleCardProps) {
  return (
    <a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Read "${article.title}" on Medium`}
      className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-sm"
    >
      <div className="aspect-[16/9] overflow-hidden border-b border-line bg-surface-elevated">
        <img
          src={article.imageUrl}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>

      <div className="flex flex-1 items-start justify-between gap-4 p-5 sm:p-6">
        <div className="flex-1">
          <time
            dateTime={article.publishedAt}
            className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink-muted"
          >
            {formatPublishedAt(article.publishedAt)}
          </time>
          <h3 className="mt-2 font-display text-[16px] font-bold leading-snug text-ink transition-colors group-hover:text-accent sm:text-[17px]">
            {article.title}
          </h3>
          <p className="mt-2.5 text-[12.5px] leading-relaxed text-ink-secondary sm:text-[13px]">
            {article.description}
          </p>
        </div>
        <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
      </div>
    </a>
  );
}
