import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { personalProfile } from '../data/profile';
import type { ThemeMode } from '../types/portfolio';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  activeSection?: string;
  onNavigateSection: (sectionId: string) => void;
  onNavigateHome: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({
  activeSection,
  onNavigateSection,
  onNavigateHome,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#e2e4eb] dark:border-white/12 bg-[#fbfcfe]/85 dark:bg-[#10111a]/85 backdrop-blur-md">
      {/* Strict 3-Zone Top Bar Contract: Brand — 5 single-line links — 1 Primary Action */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 py-3.5">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            onNavigateHome();
          }}
          className="inline-flex items-center gap-2.5 font-display text-base font-bold tracking-tight text-[#14161b] dark:text-[#f8f8f8] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a63fe] rounded-md"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient font-mono-tech text-xs font-semibold tracking-wider text-white shadow-sm">
            {personalProfile.monogram}
          </span>
          <span>{personalProfile.shortName}</span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a63fe] rounded-sm ${
                  isActive
                    ? 'border-[#5a37d1] dark:border-[#8a63fe] text-[#14161b] dark:text-[#f8f8f8]'
                    : 'border-transparent text-[#595d69] dark:text-[#9fa4b2] hover:text-[#14161b] dark:hover:text-[#f8f8f8] hover:border-[#5a37d1]/50 dark:hover:border-[#8a63fe]/50'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={personalProfile.cvUrl}
            download={personalProfile.cvFilename}
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-brand-gradient px-4 py-2 text-xs font-semibold text-[#fcfcfc] transition-all whitespace-nowrap shrink-0 min-h-[40px] shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a63fe]"
          >
            Download CV
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border border-[#e2e4eb] dark:border-white/12 text-[#14161b] dark:text-[#f8f8f8] hover:bg-[#eff2f9] dark:hover:bg-[#272833] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a63fe]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#e2e4eb] dark:border-white/12 bg-[#fbfcfe] dark:bg-[#191a24] px-4 py-4 space-y-2"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#14161b] dark:text-[#f8f8f8] hover:bg-[#eff2f9] dark:hover:bg-[#272833] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3 mt-3 border-t border-[#e2e4eb] dark:border-white/12 flex items-center justify-between gap-3">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <a
              href={personalProfile.cvUrl}
              download={personalProfile.cvFilename}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-brand-gradient px-4 py-2 text-xs font-semibold text-[#fcfcfc] transition-all whitespace-nowrap shrink-0"
            >
              Download CV
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
