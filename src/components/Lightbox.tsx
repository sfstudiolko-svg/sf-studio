import React, { useEffect, useCallback } from 'react';
import { GalleryPhoto } from '../types';
import { X, ChevronLeft, ChevronRight, Maximize2, Tag, Calendar } from 'lucide-react';

interface LightboxProps {
  photos: GalleryPhoto[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
  onEnquirePhoto?: (photo: GalleryPhoto) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  photos,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
  onEnquirePhoto
}) => {
  const currentPhoto = photos[currentIndex];

  const handlePrev = useCallback(() => {
    if (photos.length === 0) return;
    const nextIndex = (currentIndex - 1 + photos.length) % photos.length;
    onNavigate(nextIndex);
  }, [currentIndex, photos.length, onNavigate]);

  const handleNext = useCallback(() => {
    if (photos.length === 0) return;
    const nextIndex = (currentIndex + 1) % photos.length;
    onNavigate(nextIndex);
  }, [currentIndex, photos.length, onNavigate]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    // Prevent background scrolling
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

  if (!isOpen || !currentPhoto) return null;

  return (
    <div
      id="gallery-lightbox-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/95 backdrop-blur-md transition-all duration-300 p-2 sm:p-6 select-none"
      onClick={onClose}
    >
      {/* Top Header Controls Bar */}
      <div
        className="absolute top-0 left-0 right-0 p-4 sm:p-6 flex items-center justify-between z-20 bg-gradient-to-b from-[#050505] to-transparent pointer-events-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center space-x-3">
          <span className="font-serif text-sm tracking-widest text-[#D4AF37] uppercase font-bold">
            SF STUDIO
          </span>
          <span className="text-[#A3A3A3]">•</span>
          <span className="text-[10px] text-[#A3A3A3] tracking-widest uppercase font-medium">
            Photo {currentIndex + 1} of {photos.length}
          </span>
        </div>

        <div className="flex items-center space-x-2">
          {onEnquirePhoto && (
            <button
              onClick={() => {
                onClose();
                onEnquirePhoto(currentPhoto);
              }}
              className="hidden sm:flex items-center space-x-1.5 px-4 py-1.5 bg-[#D4AF37] text-black text-[10px] font-bold uppercase tracking-widest hover:bg-[#e2bf4e] transition-all cursor-pointer"
            >
              <Calendar className="w-3 h-3" />
              <span>Book This Style</span>
            </button>
          )}

          <button
            onClick={onClose}
            className="p-1.5 bg-[#111111] border border-[#D4AF37]/40 text-[#E5E5E5] hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all cursor-pointer"
            aria-label="Close Lightbox"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Image Stage Container */}
      <div
        className="relative max-w-5xl max-h-[80vh] w-full h-full flex flex-col items-center justify-center p-2 sm:p-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Navigation Arrows (Prev / Next) */}
        <button
          onClick={handlePrev}
          className="absolute left-2 sm:-left-10 top-1/2 -translate-y-1/2 p-3 bg-[#0A0A0A] border border-[#D4AF37]/40 text-[#E5E5E5] hover:text-[#D4AF37] hover:bg-[#111111] transition-all z-20 cursor-pointer"
          aria-label="Previous Photo"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={handleNext}
          className="absolute right-2 sm:-right-10 top-1/2 -translate-y-1/2 p-3 bg-[#0A0A0A] border border-[#D4AF37]/40 text-[#E5E5E5] hover:text-[#D4AF37] hover:bg-[#111111] transition-all z-20 cursor-pointer"
          aria-label="Next Photo"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* The Photo Image */}
        <div className="relative w-full h-full flex items-center justify-center overflow-hidden border border-[#D4AF37]/30 bg-[#050505] shadow-2xl">
          <img
            src={currentPhoto.src}
            alt={currentPhoto.alt}
            onError={(e) => {
              if (currentPhoto.fallbackSrc && e.currentTarget.src !== currentPhoto.fallbackSrc) {
                e.currentTarget.src = currentPhoto.fallbackSrc;
              }
            }}
            className="max-w-full max-h-[70vh] object-contain transition-all duration-300 transform scale-100"
          />
        </div>

        {/* Bottom Photo Metadata Caption */}
        <div className="mt-3 text-center max-w-2xl px-5 py-2.5 bg-[#0A0A0A] border border-white/10">
          <div className="inline-flex items-center space-x-1.5 px-2 py-0.5 border border-[#D4AF37]/30 text-[9px] uppercase font-bold tracking-widest text-[#D4AF37] mb-1">
            <Tag className="w-2.5 h-2.5 text-[#D4AF37]" />
            <span>{currentPhoto.category}</span>
          </div>

          <h3 className="font-serif text-base sm:text-lg font-normal text-[#E5E5E5] tracking-wide">
            {currentPhoto.title}
          </h3>

          {currentPhoto.subtitle && (
            <p className="text-xs text-[#A3A3A3] mt-0.5 font-serif italic">
              {currentPhoto.subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
