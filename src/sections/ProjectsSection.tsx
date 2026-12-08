import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink, Maximize2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ProjectGalleryModal } from '../components/ProjectGalleryModal';
import { SafeImage } from '../components/SafeImage';
import { SectionHeader } from '../components/SectionHeader';
import { portfolioProjects } from '../data/projects';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { filterProjects } from '../utils/portfolioFilters';

interface ProjectsSectionProps {
  onSelectProject: (slug: string) => void;
}

const PROJECT_FILTERS: ProjectCategory[] = [
  'All',
  'In Development',
  'Concept',
  'Web & Android',
  'UI/UX Design',
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<ProjectCategory>('All');
  const [ekhayaSlide, setEkhayaSlide] = useState(0);
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);
  const [modalSlideIndex, setModalSlideIndex] = useState(0);

  const visibleProjects = useMemo(
    () => filterProjects(portfolioProjects, selectedFilter),
    [selectedFilter]
  );

  const featuredProject = visibleProjects.find((p) => p.featured);
  const secondaryProjects = visibleProjects.filter((p) => !p.featured);

  const openGallery = (project: ProjectItem, startIndex = 0) => {
    setModalProject(project);
    setModalSlideIndex(startIndex);
  };

  return (
    <section
      id="projects"
      className="border-t border-[#e2e4eb] dark:border-white/12 bg-gradient-to-b from-[#fbfcfe] to-[#eff2f9]/55 dark:from-[#10111a] dark:to-[#141622] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="min-w-0 flex-1 max-w-xl">
            <SectionHeader
              index="03. Featured Projects"
              title="Practical software concepts and active builds"
              description="Software platforms, architectural residence design concepts, education tools, and local commerce—documented transparently with their current stage."
              className="mb-0"
            />
          </div>

          <div
            role="group"
            aria-label="Filter projects by stage or domain"
            className="inline-flex flex-wrap lg:flex-nowrap items-center gap-1 rounded-xl border border-[#e2e4eb] dark:border-white/12 bg-[#eff2f9] dark:bg-[#191a24] p-1 self-start lg:self-auto shrink-0"
          >
            {PROJECT_FILTERS.map((filter) => {
              const active = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setSelectedFilter(filter)}
                  aria-pressed={active}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a63fe] ${
                    active
                      ? 'bg-[#5a37d1] text-[#fcfcfc]'
                      : 'text-[#595d69] dark:text-[#9fa4b2] hover:text-[#14161b] dark:hover:text-[#f8f8f8]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State */}
        {visibleProjects.length === 0 ? (
          <div className="rounded-2xl border border-[#e2e4eb] dark:border-white/12 bg-white dark:bg-[#191a24] p-10 text-center">
            <p className="text-base font-medium text-[#14161b] dark:text-[#f8f8f8]">
              No projects match this filter yet.
            </p>
            <button
              type="button"
              onClick={() => setSelectedFilter('All')}
              className="mt-4 inline-flex items-center rounded-lg bg-[#5a37d1] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4b2bb8] transition-colors"
            >
              Show All Projects
            </button>
          </div>
        ) : null}

        {/* Flagship Project Showcase: eKhaya Student Village Management Platform */}
        {featuredProject ? (
          <article
            data-testid="featured-project-card"
            className="mb-10 rounded-2xl border border-[#e2e4eb] dark:border-white/15 bg-white dark:bg-[#191a24] overflow-hidden shadow-ekhaya"
          >
            <div className="h-1 w-full ekhaya-spectrum-line" aria-hidden="true" />
            <div className="grid lg:grid-cols-12">
              {/* Left Showcase Info */}
              <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-start gap-4">
                    {featuredProject.logoUrl ? (
                      <div className="h-16 w-16 sm:h-20 sm:w-20 shrink-0 overflow-hidden rounded-xl border border-[#e2e4eb] dark:border-white/15 bg-[#10111a]">
                        <SafeImage
                          src={featuredProject.logoUrl}
                          alt={featuredProject.logoAlt ?? `${featuredProject.title} logo`}
                          fallbackTitle={featuredProject.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : null}

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#595d69] dark:text-[#9fa4b2]">
                        <span className="font-semibold text-[#5a37d1] dark:text-[#8a63fe]">
                          Flagship Project
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Status: {featuredProject.status}</span>
                        <span aria-hidden="true">·</span>
                        <span>{featuredProject.year}</span>
                      </div>

                      <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#14161b] dark:text-[#f8f8f8] text-balance">
                        {featuredProject.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#595d69] dark:text-[#c7cbd6]">
                    {featuredProject.overview}
                  </p>

                  <div className="mt-6">
                    <h4 className="text-xs font-semibold tracking-wide text-[#14161b] dark:text-[#f8f8f8] mb-3">
                      Modules Being Developed
                    </h4>
                    <ul className="grid gap-2 sm:grid-cols-2 text-sm text-[#595d69] dark:text-[#9fa4b2]">
                      {featuredProject.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 rounded-full bg-[#5a37d1] dark:bg-[#fe860f] shrink-0"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-4 pt-5 border-t border-[#e2e4eb] dark:border-white/12">
                  <p className="text-xs leading-relaxed text-[#595d69] dark:text-[#9fa4b2]">
                    <span className="font-semibold text-[#14161b] dark:text-[#f8f8f8]">
                      Technologies:{' '}
                    </span>
                    {featuredProject.technologies.join(' · ')}
                  </p>

                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProject(featuredProject.slug)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-brand-gradient px-3.5 py-2.5 text-xs font-semibold text-[#fcfcfc] transition-all whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a63fe]"
                    >
                      <span>Explore Showcase</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => openGallery(featuredProject, ekhayaSlide)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#e2e4eb] dark:border-white/15 px-3.5 py-2.5 text-xs font-medium text-[#14161b] dark:text-[#f8f8f8] hover:border-[#5a37d1]/50 dark:hover:border-[#8a63fe]/50 transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a63fe]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Gallery</span>
                    </button>

                    {featuredProject.demoUrl ? (
                      <a
                        href={featuredProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#c96200] dark:text-[#fe860f] hover:underline whitespace-nowrap shrink-0"
                      >
                        <span>Live Site</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}

                    {featuredProject.githubUrl ? (
                      <a
                        href={featuredProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#5a37d1] dark:text-[#8a63fe] hover:underline whitespace-nowrap shrink-0"
                      >
                        <span>GitHub</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>

              {/* Right Interactive Gallery */}
              <div className="lg:col-span-6 border-t lg:border-t-0 lg:border-l border-[#e2e4eb] dark:border-white/12 bg-[#eff2f9]/80 dark:bg-[#13141f] p-5 sm:p-6 flex flex-col justify-between gap-4">
                <div className="relative overflow-hidden rounded-xl border border-[#e2e4eb] dark:border-white/12 bg-[#10111a] aspect-[16/10]">
                  <SafeImage
                    src={featuredProject.gallery[ekhayaSlide]?.src ?? ''}
                    alt={featuredProject.gallery[ekhayaSlide]?.alt ?? featuredProject.title}
                    fallbackTitle={featuredProject.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex items-start justify-between gap-4">
                  <p className="text-xs leading-relaxed text-[#595d69] dark:text-[#9fa4b2]">
                    {featuredProject.gallery[ekhayaSlide]?.caption}
                  </p>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setEkhayaSlide(
                          (prev) =>
                            (prev - 1 + featuredProject.gallery.length) %
                            featuredProject.gallery.length
                        )
                      }
                      aria-label="Previous eKhaya screenshot"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#e2e4eb] dark:border-white/12 bg-white dark:bg-[#272833] text-[#14161b] dark:text-white hover:border-[#5a37d1] dark:hover:border-[#8a63fe] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a63fe]"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setEkhayaSlide((prev) => (prev + 1) % featuredProject.gallery.length)
                      }
                      aria-label="Next eKhaya screenshot"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#e2e4eb] dark:border-white/12 bg-white dark:bg-[#272833] text-[#14161b] dark:text-white hover:border-[#5a37d1] dark:hover:border-[#8a63fe] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a63fe]"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Gallery Thumbnails */}
                <div className="grid grid-cols-5 gap-2">
                  {featuredProject.gallery.map((item, index) => {
                    const isActive = ekhayaSlide === index;
                    return (
                      <button
                        key={item.alt}
                        type="button"
                        onClick={() => setEkhayaSlide(index)}
                        aria-label={`Select slide ${index + 1}: ${item.alt}`}
                        aria-pressed={isActive}
                        className={`overflow-hidden rounded-lg border transition-all aspect-[16/10] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a63fe] ${
                          isActive
                            ? 'border-[#5a37d1] dark:border-[#fe860f] ring-1 ring-[#5a37d1]/40 dark:ring-[#fe860f]/40'
                            : 'border-[#e2e4eb] dark:border-white/12 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <SafeImage
                          src={item.src}
                          alt={item.alt}
                          fallbackTitle={featuredProject.title}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </article>
        ) : null}

        {/* Secondary Projects Grid */}
        {secondaryProjects.length > 0 ? (
          <div
            className={`grid gap-6 md:grid-cols-2 ${secondaryProjects.length >= 3 ? 'lg:grid-cols-3' : ''}`}
            data-testid="secondary-projects-grid"
          >
            {secondaryProjects.map((project) => (
              <article
                key={project.id}
                className="rounded-2xl border border-[#e2e4eb] dark:border-white/12 bg-white dark:bg-[#191a24] overflow-hidden flex flex-col justify-between hover:border-[#5a37d1]/50 dark:hover:border-[#8a63fe]/50 transition-colors shadow-ekhaya"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#e2e4eb] dark:border-white/12 bg-[#10111a]">
                    <SafeImage
                      src={project.gallery[0]?.src ?? ''}
                      alt={project.gallery[0]?.alt ?? project.title}
                      fallbackTitle={project.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#595d69] dark:text-[#9fa4b2]">
                      <span className="font-semibold text-[#5a37d1] dark:text-[#8a63fe]">
                        {project.status}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#14161b] dark:text-[#f8f8f8] text-balance">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#595d69] dark:text-[#9fa4b2]">
                      {project.overview}
                    </p>
                    <p className="mt-4 text-xs text-[#595d69] dark:text-[#9fa4b2]">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[#e2e4eb] dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project.slug)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#5a37d1] px-4 py-2 text-xs font-semibold text-[#fcfcfc] hover:bg-[#4b2bb8] transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a63fe]"
                  >
                    <span>View Details</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openGallery(project, 0)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#595d69] dark:text-[#9fa4b2] hover:text-[#5a37d1] dark:hover:text-[#8a63fe] transition-colors min-h-[40px]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Preview</span>
                    </button>

                    {project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#c96200] dark:text-[#fe860f] hover:underline min-h-[40px]"
                      >
                        <span>Visit Site</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : null}
      </div>

      <ProjectGalleryModal
        isOpen={Boolean(modalProject)}
        projectTitle={modalProject?.title ?? ''}
        images={modalProject?.gallery ?? []}
        activeIndex={modalSlideIndex}
        onClose={() => setModalProject(null)}
        onSelectIndex={setModalSlideIndex}
      />
    </section>
  );
}
