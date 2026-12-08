import { ArrowUp, ExternalLink, Mail } from 'lucide-react';
import { personalProfile } from '../data/profile';
import type { ThemeMode } from '../types/portfolio';
import { ThemeToggle } from './ThemeToggle';

interface FooterProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigateSection: (sectionId: string) => void;
}

const FOOTER_NAV = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'journey', label: 'Journey' },
  { id: 'services', label: 'Interests' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ theme, onToggleTheme, onNavigateSection }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const hasGithub = Boolean(personalProfile.githubUrl.trim());
  const hasLinkedin = Boolean(personalProfile.linkedinUrl.trim());

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#e2e4eb] dark:border-white/12 bg-[#eff2f9] dark:bg-[#0b0c13]">
      <div className="h-0.5 w-full ekhaya-spectrum-line opacity-90" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3 md:items-start">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-gradient font-mono-tech text-xs font-semibold tracking-wider text-white">
                {personalProfile.monogram}
              </span>
              <div>
                <p className="font-display text-base font-bold text-[#14161b] dark:text-[#f8f8f8]">
                  {personalProfile.fullName}
                </p>
                <p className="text-xs text-[#595d69] dark:text-[#9fa4b2]">
                  {personalProfile.title} · {personalProfile.location}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#595d69] dark:text-[#9fa4b2] max-w-sm">
              Building practical software foundations across web applications, Android development,
              and thoughtful UI/UX design.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-6 gap-y-2.5">
            {FOOTER_NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection(item.id);
                }}
                className="text-sm text-[#595d69] dark:text-[#9fa4b2] hover:text-[#5a37d1] dark:hover:text-[#8a63fe] transition-colors py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col items-start md:items-end gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <ThemeToggle theme={theme} onToggle={onToggleTheme} />
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="inline-flex items-center gap-2 rounded-lg border border-[#e2e4eb] dark:border-white/15 bg-white dark:bg-[#191a24] px-3.5 py-2 text-xs font-medium text-[#14161b] dark:text-[#f8f8f8] hover:border-[#5a37d1]/50 dark:hover:border-[#8a63fe]/50 transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a63fe]"
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Top</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#595d69] dark:text-[#9fa4b2]">
              <a
                href={`mailto:${personalProfile.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#5a37d1] dark:hover:text-[#8a63fe] transition-colors"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Email</span>
              </a>
              {hasGithub ? (
                <a
                  href={personalProfile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#5a37d1] dark:hover:text-[#8a63fe] transition-colors"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ) : null}
              {hasLinkedin ? (
                <a
                  href={personalProfile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#5a37d1] dark:hover:text-[#8a63fe] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#e2e4eb] dark:border-white/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#595d69] dark:text-[#9fa4b2]">
          <p>© {currentYear} {personalProfile.fullName}. All rights reserved.</p>
          <p>Static Portfolio · Built with React, TypeScript &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
