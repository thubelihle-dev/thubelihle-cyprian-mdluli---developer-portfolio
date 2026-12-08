import { Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../types/portfolio';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={isDark}
      className="inline-flex items-center gap-2 rounded-lg border border-[#e2e4eb] dark:border-white/15 bg-white dark:bg-[#191a24] px-3.5 py-2 text-xs font-medium text-[#14161b] dark:text-[#f8f8f8] hover:border-[#5a37d1]/50 dark:hover:border-[#8a63fe]/60 transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a63fe]"
    >
      {isDark ? (
        <>
          <Sun className="h-3.5 w-3.5 text-[#fe860f]" aria-hidden="true" />
          <span>Light Mode</span>
        </>
      ) : (
        <>
          <Moon className="h-3.5 w-3.5 text-[#5a37d1]" aria-hidden="true" />
          <span>Dark Mode</span>
        </>
      )}
    </button>
  );
}
