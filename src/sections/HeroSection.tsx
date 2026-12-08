import { ArrowDownRight, Download, ExternalLink, Mail } from 'lucide-react';
import ekhayaCampusHeroImg from '../assets/images/ekhaya/campus-hero.jpg';
import { SafeImage } from '../components/SafeImage';
import { ThemeToggle } from '../components/ThemeToggle';
import { personalProfile } from '../data/profile';
import type { ThemeMode } from '../types/portfolio';

interface HeroSectionProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigateSection: (sectionId: string) => void;
}

const FOCUS_PILLARS = [
  {
    index: '01',
    accentClass: 'text-[#5a37d1] dark:text-[#8a63fe]',
    label: 'Web Development',
    detail: 'React, TypeScript, HTML, CSS & responsive interfaces',
  },
  {
    index: '02',
    accentClass: 'text-[#c96200] dark:text-[#fe860f]',
    label: 'Android Development',
    detail: 'Kotlin & Android Studio mobile workflows',
  },
  {
    index: '03',
    accentClass: 'text-[#2b7a1e] dark:text-[#73d25d]',
    label: 'UI/UX Design',
    detail: 'Accessible layouts, user flows & interface prototyping',
  },
  {
    index: '04',
    accentClass: 'text-[#5a37d1] dark:text-[#8a63fe]',
    label: 'Digital Solutions',
    detail: 'Property management, EdTech & local commerce concepts',
  },
];

export function HeroSection({ theme, onToggleTheme, onNavigateSection }: HeroSectionProps) {
  const hasGithub = Boolean(personalProfile.githubUrl.trim());
  const hasLinkedin = Boolean(personalProfile.linkedinUrl.trim());
  const nameParts = personalProfile.fullName.split(' ');
  const surname = nameParts.pop() ?? '';
  const givenNames = nameParts.join(' ');

  return (
    <section id="top" className="relative overflow-hidden pt-6 pb-16 sm:pt-10 sm:pb-24">
      {/* Subtle architectural eKhaya campus backdrop with measured light/dark contrast scrim */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[540px] overflow-hidden">
        <img
          src={ekhayaCampusHeroImg}
          alt=""
          className="h-full w-full object-cover object-center opacity-15 dark:opacity-25 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#fbfcfe]/88 via-[#fbfcfe]/90 to-[#fbfcfe] dark:from-[#10111a]/80 dark:via-[#10111a]/86 dark:to-[#10111a]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_75%_20%,rgba(90,55,209,0.22),transparent),radial-gradient(ellipse_45%_40%_at_18%_28%,rgba(254,134,15,0.12),transparent)]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero Utility Bar */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#e2e4eb] dark:border-white/12 pb-4">
          <p className="font-mono-tech text-xs tracking-wide text-[#595d69] dark:text-[#9fa4b2]">
            {personalProfile.monogram} · {personalProfile.title} · {personalProfile.location}
          </p>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>

        {/* 2-Column Split Hero */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Brand Identity & Primary Actions */}
          <div className="lg:col-span-7 flex flex-col justify-center gap-8">
            <div>
              <p className="text-sm font-semibold text-[#5a37d1] dark:text-[#8a63fe]">
                {personalProfile.subtitle}
              </p>

              <h1
                className="mt-4 font-display font-extrabold tracking-tight text-[#14161b] dark:text-[#f8f8f8] text-balance leading-[1.06]"
                style={{ fontSize: 'clamp(2.3rem, 4.5vw, 3.9rem)' }}
              >
                {givenNames} <span className="text-brand-gradient">{surname}</span>
              </h1>

              <div className="mt-4 h-0.5 w-24 rounded-full ekhaya-spectrum-line" aria-hidden="true" />

              <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#595d69] dark:text-[#c7cbd6]">
                {personalProfile.introShort}
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigateSection('projects')}
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-gradient px-5 py-3 text-sm font-semibold text-[#fcfcfc] transition-all whitespace-nowrap shrink-0 min-h-[44px] shadow-md shadow-[#5a37d1]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a63fe]"
                >
                  <span>View My Projects</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={personalProfile.cvUrl}
                  download={personalProfile.cvFilename}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#e2e4eb] dark:border-white/15 bg-white dark:bg-[#191a24] px-5 py-3 text-sm font-medium text-[#14161b] dark:text-[#f8f8f8] hover:border-[#5a37d1]/60 dark:hover:border-[#8a63fe]/60 transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a63fe]"
                >
                  <Download className="h-4 w-4 text-[#5a37d1] dark:text-[#8a63fe]" aria-hidden="true" />
                  <span>Download CV</span>
                </a>

                <button
                  type="button"
                  onClick={() => onNavigateSection('contact')}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#e2e4eb] dark:border-white/15 bg-white/75 dark:bg-[#191a24]/75 px-5 py-3 text-sm font-medium text-[#14161b] dark:text-[#f8f8f8] hover:border-[#fe860f]/60 transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a63fe]"
                >
                  <Mail className="h-4 w-4 text-[#c96200] dark:text-[#fe860f]" aria-hidden="true" />
                  <span>Contact Me</span>
                </button>
              </div>

              {(hasGithub || hasLinkedin) ? (
                <div className="flex flex-wrap items-center gap-5 pt-1 text-sm text-[#595d69] dark:text-[#9fa4b2]">
                  {hasGithub ? (
                    <a
                      href={personalProfile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium hover:text-[#5a37d1] dark:hover:text-[#8a63fe] transition-colors"
                    >
                      <span>GitHub</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                  {hasLinkedin ? (
                    <a
                      href={personalProfile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium hover:text-[#5a37d1] dark:hover:text-[#8a63fe] transition-colors"
                    >
                      <span>LinkedIn</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>

          {/* Right Column: Personal Portrait Photograph */}
          <div className="lg:col-span-5">
            <div className="h-full overflow-hidden rounded-2xl border border-[#e2e4eb] dark:border-white/12 bg-white dark:bg-[#191a24] flex flex-col shadow-ekhaya">
              <div className="h-1 w-full ekhaya-spectrum-line" aria-hidden="true" />
              <div className="relative flex-1 min-h-[340px] sm:min-h-[390px] bg-[#191a24]">
                <SafeImage
                  src={personalProfile.avatarUrl}
                  alt={personalProfile.avatarAlt}
                  fallbackTitle={`${personalProfile.monogram} — ${personalProfile.fullName}`}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="border-t border-[#e2e4eb] dark:border-white/12 px-5 py-3.5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold text-[#14161b] dark:text-[#f8f8f8] truncate">
                    {personalProfile.fullName}
                  </p>
                  <p className="text-xs text-[#595d69] dark:text-[#9fa4b2] truncate">
                    {personalProfile.title} · {personalProfile.location}
                  </p>
                </div>
                <span className="font-mono-tech text-xs font-semibold text-[#5a37d1] dark:text-[#8a63fe] shrink-0">
                  {personalProfile.monogram}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Focus Strip Below Split Hero */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#e2e4eb] dark:border-white/12 pt-8">
          {FOCUS_PILLARS.map((pillar) => (
            <div key={pillar.index} className="space-y-1.5">
              <h2 className="font-display text-sm font-bold text-[#14161b] dark:text-[#f8f8f8]">
                <span className={`font-mono-tech mr-1.5 ${pillar.accentClass}`}>{pillar.index}.</span>
                {pillar.label}
              </h2>
              <p className="text-xs leading-relaxed text-[#595d69] dark:text-[#9fa4b2]">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
