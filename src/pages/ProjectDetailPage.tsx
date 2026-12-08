import { ArrowLeft, ChevronLeft, ChevronRight, ExternalLink, Maximize2 } from 'lucide-react';
import { useState } from 'react';
import { ProjectGalleryModal } from '../components/ProjectGalleryModal';
import { SafeImage } from '../components/SafeImage';
import type { ProjectItem } from '../types/portfolio';

interface ProjectDetailPageProps {
  project: ProjectItem;
  onBackToProjects: () => void;
}

export function ProjectDetailPage({ project, onBackToProjects }: ProjectDetailPageProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  const currentImage = project.gallery[activeSlide] ?? project.gallery[0];

  return (
    <main className="py-10 sm:py-16 animate-reveal">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <button
          type="button"
          onClick={onBackToProjects}
          className="inline-flex items-center gap-2 rounded-lg border border-[#e2e4eb] dark:border-white/12 bg-white dark:bg-[#191a24] px-4 py-2 text-xs font-medium text-[#14161b] dark:text-[#f8f8f8] hover:border-[#5a37d1]/50 dark:hover:border-[#8a63fe]/50 transition-colors min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a63fe]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to All Projects</span>
        </button>

        <header className="mt-8 border-b border-[#e2e4eb] dark:border-white/12 pb-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            {project.logoUrl ? (
              <div className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-2xl border border-[#e2e4eb] dark:border-white/15 bg-[#10111a]">
                <SafeImage
                  src={project.logoUrl}
                  alt={project.logoAlt ?? `${project.title} logo`}
                  fallbackTitle={project.title}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : null}

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#595d69] dark:text-[#9fa4b2]">
                <span className="font-semibold text-[#5a37d1] dark:text-[#8a63fe]">
                  {project.status}
                </span>
                <span aria-hidden="true">·</span>
                <span>{project.year}</span>
                <span aria-hidden="true">·</span>
                <span>{project.role}</span>
              </div>

              <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14161b] dark:text-[#f8f8f8] text-balance">
                {project.title}
              </h1>
            </div>
          </div>

          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#595d69] dark:text-[#c7cbd6] max-w-3xl">
            {project.tagline}
          </p>

          {(project.githubUrl || project.demoUrl) ? (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-gradient px-4 py-2.5 text-xs font-semibold text-[#fcfcfc] transition-all"
                >
                  <span>Visit Live Concept Site</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#e2e4eb] dark:border-white/15 bg-white dark:bg-[#191a24] px-4 py-2.5 text-xs font-medium text-[#14161b] dark:text-[#f8f8f8] hover:border-[#5a37d1]/50 dark:hover:border-[#8a63fe]/50 transition-colors"
                >
                  <span>View Source on GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          ) : null}
        </header>

        {/* Gallery Showcase */}
        {project.gallery.length > 0 && currentImage ? (
          <section aria-label="Project gallery" className="mt-10">
            <div className="overflow-hidden rounded-2xl border border-[#e2e4eb] dark:border-white/12 bg-[#10111a] shadow-ekhaya">
              <div className="aspect-[16/9] w-full bg-[#10111a]">
                <SafeImage
                  src={currentImage.src}
                  alt={currentImage.alt}
                  fallbackTitle={project.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="border-t border-white/12 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#191a24] text-[#f8f8f8]">
                <p className="text-sm leading-relaxed text-[#c7cbd6]">{currentImage.caption}</p>
                <div className="flex items-center gap-2 shrink-0">
                  {project.gallery.length > 1 ? (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveSlide(
                            (prev) => (prev - 1 + project.gallery.length) % project.gallery.length
                          )
                        }
                        aria-label="Previous image"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#272833] hover:bg-white/15 transition-colors"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveSlide((prev) => (prev + 1) % project.gallery.length)
                        }
                        aria-label="Next image"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#272833] hover:bg-white/15 transition-colors"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-[#272833] px-3 text-xs font-medium hover:bg-white/15 transition-colors"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Fullscreen</span>
                  </button>
                </div>
              </div>
            </div>

            {project.gallery.length > 1 ? (
              <div className="mt-3 grid grid-cols-3 sm:grid-cols-5 gap-3">
                {project.gallery.map((item, idx) => (
                  <button
                    key={item.alt}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`View gallery image ${idx + 1}`}
                    aria-pressed={activeSlide === idx}
                    className={`overflow-hidden rounded-xl border aspect-[16/10] transition-all ${
                      activeSlide === idx
                        ? 'border-[#5a37d1] dark:border-[#fe860f] ring-1 ring-[#5a37d1]/40 dark:ring-[#fe860f]/40'
                        : 'border-[#e2e4eb] dark:border-white/12 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={item.src}
                      alt={item.alt}
                      fallbackTitle={project.title}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            ) : null}
          </section>
        ) : null}

        {/* Detailed Breakdown */}
        <div className="mt-12 grid gap-8 md:grid-cols-12">
          <div className="md:col-span-7 space-y-8">
            <div>
              <h2 className="font-display text-xl font-semibold text-[#14161b] dark:text-[#f8f8f8]">
                Project Overview
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#595d69] dark:text-[#c7cbd6]">
                {project.overview}
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-[#14161b] dark:text-[#f8f8f8]">
                Problem Context &amp; Motivation
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#595d69] dark:text-[#c7cbd6]">
                {project.problemContext}
              </p>
            </div>
          </div>

          <aside className="md:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#e2e4eb] dark:border-white/12 bg-white dark:bg-[#191a24] p-6">
              <h2 className="font-display text-base font-semibold text-[#14161b] dark:text-[#f8f8f8] mb-4">
                Planned &amp; Active Features
              </h2>
              <ul className="space-y-2.5 text-sm text-[#595d69] dark:text-[#9fa4b2]">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-[#5a37d1] dark:bg-[#fe860f] shrink-0"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#e2e4eb] dark:border-white/12 bg-white dark:bg-[#191a24] p-6">
              <h2 className="font-display text-base font-semibold text-[#14161b] dark:text-[#f8f8f8] mb-3">
                Technologies &amp; Focus Areas
              </h2>
              <p className="text-sm leading-relaxed text-[#595d69] dark:text-[#9fa4b2]">
                {project.technologies.join(' · ')}
              </p>
            </div>
          </aside>
        </div>
      </div>

      <ProjectGalleryModal
        isOpen={modalOpen}
        projectTitle={project.title}
        images={project.gallery}
        activeIndex={activeSlide}
        onClose={() => setModalOpen(false)}
        onSelectIndex={setActiveSlide}
      />
    </main>
  );
}
