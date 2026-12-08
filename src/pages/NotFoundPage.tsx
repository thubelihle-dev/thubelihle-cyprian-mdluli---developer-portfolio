import { ArrowLeft } from 'lucide-react';

interface NotFoundPageProps {
  requestedPath: string;
  onReturnHome: () => void;
}

export function NotFoundPage({ requestedPath, onReturnHome }: NotFoundPageProps) {
  return (
    <main className="py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 text-center">
        <p className="font-mono-tech text-xs font-semibold tracking-wider text-[#5a37d1] dark:text-[#8a63fe]">
          404 · Page Not Found
        </p>
        <h1 className="mt-4 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#14161b] dark:text-[#f8f8f8]">
          That route does not exist
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#595d69] dark:text-[#9fa4b2]">
          The requested path{' '}
          <span className="font-mono-tech text-xs text-[#14161b] dark:text-[#f8f8f8]">
            {requestedPath}
          </span>{' '}
          could not be found in this portfolio.
        </p>
        <div className="mt-8">
          <button
            type="button"
            onClick={onReturnHome}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-gradient px-5 py-3 text-sm font-semibold text-[#fcfcfc] transition-all min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a63fe]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return to Portfolio</span>
          </button>
        </div>
      </div>
    </main>
  );
}
