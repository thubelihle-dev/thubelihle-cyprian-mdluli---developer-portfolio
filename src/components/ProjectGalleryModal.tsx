import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect } from 'react';
import type { ProjectImage } from '../types/portfolio';
import { SafeImage } from './SafeImage';

interface ProjectGalleryModalProps {
  isOpen: boolean;
  projectTitle: string;
  images: ProjectImage[];
  activeIndex: number;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function ProjectGalleryModal({
  isOpen,
  projectTitle,
  images,
  activeIndex,
  onClose,
  onSelectIndex,
}: ProjectGalleryModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && images.length > 1) {
        onSelectIndex((activeIndex + 1) % images.length);
      } else if (event.key === 'ArrowLeft' && images.length > 1) {
        onSelectIndex((activeIndex - 1 + images.length) % images.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, images.length, onClose, onSelectIndex]);

  if (!isOpen || images.length === 0) {
    return null;
  }

  const currentImage = images[activeIndex] ?? images[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${projectTitle} image gallery`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl rounded-2xl border border-white/15 bg-[#191a24] p-4 sm:p-6 text-[#f8f8f8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-display text-lg font-semibold truncate">{projectTitle}</h3>
            <p className="text-xs text-[#9fa4b2] tabular-nums">
              Slide {activeIndex + 1} of {images.length}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#272833] text-[#f8f8f8] hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a63fe]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative overflow-hidden rounded-xl border border-white/12 bg-[#10111a]">
          <SafeImage
            src={currentImage.src}
            alt={currentImage.alt}
            fallbackTitle={projectTitle}
            className="max-h-[65vh] w-full object-contain"
          />
        </div>

        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#c8ccd6] leading-relaxed">{currentImage.caption}</p>
          {images.length > 1 ? (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex - 1 + images.length) % images.length)}
                aria-label="Previous gallery image"
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/15 bg-[#272833] px-3 text-xs font-medium text-white hover:bg-white/15 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a63fe]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex + 1) % images.length)}
                aria-label="Next gallery image"
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/15 bg-[#272833] px-3 text-xs font-medium text-white hover:bg-white/15 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a63fe]"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
