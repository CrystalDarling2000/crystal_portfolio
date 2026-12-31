import { ArrowUpRight } from 'lucide-react';
import { TECHNICAL_WRITING } from '../data/portfolio';
import { MediumArticleCard } from './MediumArticleCard';
import { Reveal, SectionHeading } from './MotionPrimitives';

export function Writing() {
  const articles = [...TECHNICAL_WRITING.articles].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
  const articleStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: articles.map((article, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'BlogPosting',
        headline: article.title,
        description: article.description,
        datePublished: article.publishedAt,
        image: article.imageUrl,
        url: article.url,
        author: {
          '@type': 'Person',
          name: 'Crystal Darling',
          url: TECHNICAL_WRITING.profileUrl,
        },
      },
    })),
  };

  return (
    <section id="writing" className="mt-20 border-t border-line pt-10 sm:mt-24 sm:pt-12">
      <SectionHeading
        index="04 / PUBLICATIONS"
        title="Ideas, Insights"
        italicAccent="& Experiences"
        subtitle="Exploring AI, sharing technical knowledge, and documenting my journey through technology, innovation, and community building."
      />

      <Reveal delay={0.05} className="mt-5 flex justify-end">
        <a
          href={TECHNICAL_WRITING.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3.5 py-2 text-xs font-semibold text-ink-secondary transition-colors hover:border-accent/40 hover:text-accent"
        >
          Read More on Medium
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </Reveal>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {articles.map((article, index) => (
          <Reveal key={article.url} delay={index * 0.05}>
            <MediumArticleCard article={article} />
          </Reveal>
        ))}
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleStructuredData).replace(/</g, '\\u003c'),
        }}
      />
    </section>
  );
}
