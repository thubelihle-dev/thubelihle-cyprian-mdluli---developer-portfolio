import { useMemo, useState } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { technicalSkills } from '../data/skills';
import type { SkillCategory, SkillLevel } from '../types/portfolio';
import { filterSkills, getSkillCategories } from '../utils/portfolioFilters';

const LEVEL_WIDTH: Record<SkillLevel, string> = {
  Developing: 'w-4/6',
  Practicing: 'w-3/6',
  Foundational: 'w-2/6',
  Exploring: 'w-1/6',
};

const CATEGORY_ACCENT: Record<SkillCategory, string> = {
  Frontend: 'bg-[#5a37d1] dark:bg-[#8a63fe]',
  Backend: 'bg-[#2b7a1e] dark:bg-[#73d25d]',
  Tools: 'bg-[#d96500] dark:bg-[#fe860f]',
  Design: 'bg-brand-gradient',
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory | 'All'>('All');

  const categories = useMemo(() => getSkillCategories(technicalSkills), []);
  const visibleSkills = useMemo(
    () => filterSkills(technicalSkills, selectedCategory),
    [selectedCategory]
  );

  return (
    <section id="skills" className="border-t border-[#e2e4eb] dark:border-white/12 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="min-w-0 flex-1 max-w-xl">
            <SectionHeader
              index="02. Technical Skills"
              title="Foundations across web, mobile, tools, and UI/UX"
              description="Skills are organized by domain with honest learning stages—updated continuously as practical projects expand."
              className="mb-0"
            />
          </div>

          {/* Interactive Category Filter Segmented Control */}
          <div
            role="group"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap md:flex-nowrap items-center gap-1 rounded-xl border border-[#e2e4eb] dark:border-white/12 bg-[#eff2f9] dark:bg-[#191a24] p-1 self-start md:self-auto shrink-0"
          >
            {(['All', ...categories] as const).map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a63fe] ${
                    active
                      ? 'bg-[#5a37d1] text-[#fcfcfc]'
                      : 'text-[#595d69] dark:text-[#9fa4b2] hover:text-[#14161b] dark:hover:text-[#f8f8f8]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="skills-grid">
          {visibleSkills.map((skill) => (
            <article
              key={skill.id}
              className="rounded-xl border border-[#e2e4eb] dark:border-white/12 bg-white dark:bg-[#191a24] p-5 flex flex-col justify-between gap-4 hover:border-[#5a37d1]/50 dark:hover:border-[#8a63fe]/50 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#595d69] dark:text-[#9fa4b2] mb-2">
                  <span>{skill.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#5a37d1] dark:text-[#8a63fe]">
                    {skill.level}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-[#14161b] dark:text-[#f8f8f8]">
                  {skill.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#595d69] dark:text-[#9fa4b2]">
                  {skill.summary}
                </p>
              </div>

              {/* Subtle Honest Stage Bar */}
              <div
                aria-label={`${skill.name} stage: ${skill.level}`}
                className="h-1.5 w-full overflow-hidden rounded-full bg-[#eff2f9] dark:bg-[#272833]"
              >
                <div
                  className={`h-full rounded-full ${CATEGORY_ACCENT[skill.category]} ${LEVEL_WIDTH[skill.level]}`}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
