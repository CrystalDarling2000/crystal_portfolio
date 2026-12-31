import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, X } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import { CoverArtwork, Reveal, SectionHeading } from './MotionPrimitives';

const COVER_VARIANTS: Record<string, 'agents' | 'rag' | 'automation' | 'research' | 'learning'> = {
  'multi-agent-research': 'agents',
  'rag-applications': 'rag',
  'ai-automation': 'automation',
  'softhsm-pos-key-management': 'automation',
  'cardiovascular-disease-detection': 'research',
  'ai-learning-platform': 'learning',
};

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    activeCategory === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="mt-20 border-t border-line pt-10 sm:mt-24 sm:pt-12">
      <SectionHeading
        index="04 / SELECTED WORK"
        title="Ideas Turned Into"
        italicAccent="Intelligent Solutions."
        subtitle="Selected work and research across agentic AI, RAG, automation, and intelligent systems."
      />

      {/* Minimal filter tabs */}
      <Reveal delay={0.05} className="mt-6 flex flex-wrap gap-2">
        {PROJECT_CATEGORIES.map((category) => {
          const active = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-3 py-1 rounded-full font-mono text-[10.5px] uppercase tracking-[0.08em] transition-all cursor-pointer ${
                active
                  ? 'bg-ink text-canvas'
                  : 'bg-surface border border-line text-ink-secondary hover:text-ink hover:border-line-strong'
              }`}
            >
              {category}
            </button>
          );
        })}
      </Reveal>

      {/* Signature 2-column showcase grid */}
      <motion.div layout className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 120, damping: 22, delay: idx * 0.03 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:border-line-strong"
            >
              {/* Visual cover */}
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="relative w-full text-left cursor-pointer focus:outline-none"
                aria-label={`Inspect ${project.title}`}
              >
                <CoverArtwork
                  variant={COVER_VARIANTS[project.id] ?? 'agents'}
                  className="aspect-[16/10] w-full border-b border-line"
                />
                <span className="absolute left-3 top-3 rounded-md border border-line bg-white/95 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink-secondary">
                  {project.category}
                </span>
                <span className="absolute right-3 top-3 rounded-md border border-line bg-white/95 px-2.5 py-1 font-mono text-[9.5px] text-ink-secondary">
                  {project.status}
                </span>
              </button>

              {/* Editorial caption */}
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display font-bold text-[16.5px] text-ink tracking-[-0.015em] leading-snug">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-left hover:text-accent transition-colors cursor-pointer"
                    >
                      {project.title}
                    </button>
                  </h3>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Open details for ${project.title}`}
                    className="p-1 text-ink-muted hover:text-ink transition-colors cursor-pointer shrink-0"
                  >
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>

                <p className="mt-1.5 text-[13.5px] text-ink-secondary leading-[1.6] flex-1">
                  {project.shortDescription}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${project.title} technologies`}>
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="px-2 py-0.5 rounded-md bg-pill border border-line font-mono text-[10px] text-ink-secondary"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 pt-3.5 border-t border-line flex items-center justify-between gap-3 text-[11.5px] font-mono">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-ink"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>SOURCE</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-ink-muted">
                      <Github className="h-3.5 w-3.5" />
                      <span>Repository link not provided</span>
                    </span>
                  )}

                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-accent transition-opacity hover:opacity-80"
                    >
                      <span>LIVE DEMO</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#14283f]/55 p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 180, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl bg-surface border border-line-strong shadow-2xl overflow-hidden"
            >
              <div className="relative">
                <CoverArtwork
                  variant={COVER_VARIANTS[selectedProject.id] ?? 'agents'}
                  className="w-full aspect-[16/8] border-b border-line"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute right-3.5 top-3.5 rounded-lg border border-line bg-surface p-2 text-ink transition-colors hover:text-accent"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                  {selectedProject.category} · {selectedProject.status}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-display font-bold text-xl text-ink"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] text-ink-secondary leading-[1.68]">
                  {selectedProject.shortDescription}
                </p>

                <div className="mt-4 rounded-xl bg-surface-elevated border border-line p-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                    Project Notes
                  </p>
                  <p className="mt-1 text-[12.5px] text-ink-secondary leading-relaxed">
                    {selectedProject.details}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-pill border border-line font-mono text-[11px] text-ink-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {(selectedProject.githubUrl || selectedProject.liveDemoUrl) && (
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-4">
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-[12px] font-bold text-canvas transition-opacity hover:opacity-90"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub Repository
                      </a>
                    )}
                    {selectedProject.liveDemoUrl && (
                      <a
                        href={selectedProject.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-pill px-4 py-2 text-[12px] font-bold text-ink transition-colors hover:border-accent/50 hover:text-accent"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
