import React, { useState, useMemo } from 'react';
import { GalleryPhoto, GalleryCategory } from '../types';
import { galleryPhotos } from '../data/galleryData';
import { Lightbox } from './Lightbox';
import { Camera, Maximize2, Sparkles, Eye } from 'lucide-react';

interface GalleryProps {
  onOpenEnquiry: (serviceName?: string) => void;
}

const CATEGORIES: { label: string; value: GalleryCategory }[] = [
  { label: 'ALL', value: 'ALL' },
  { label: 'WEDDING', value: 'WEDDING' },
  { label: 'ENGAGEMENT', value: 'ENGAGEMENT' },
  { label: 'RECEPTION', value: 'RECEPTION' },
  { label: 'HALDI', value: 'HALDI' },
  { label: 'MEHNDI', value: 'MEHNDI' },
  { label: 'PRE-WEDDING', value: 'PRE-WEDDING' },
  { label: 'BIRTHDAY', value: 'BIRTHDAY' },
];

export const Gallery: React.FC<GalleryProps> = ({ onOpenEnquiry }) => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('ALL');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);

  // Filtered Photos
  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'ALL') {
      return galleryPhotos;
    }
    return galleryPhotos.filter(
      (p) => p.category.toUpperCase() === activeCategory.toUpperCase()
    );
  }, [activeCategory]);

  const handleOpenLightbox = (photo: GalleryPhoto) => {
    const index = filteredPhotos.findIndex((p) => p.id === photo.id);
    setSelectedPhotoIndex(index !== -1 ? index : 0);
    setLightboxOpen(true);
  };

  return (
    <section id="gallery" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background Accent glow */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#D4AF37]/5 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-[#D4AF37]/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 border border-[#D4AF37]/30 bg-[#0A0A0A] text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] mb-3">
            <Camera className="w-3.5 h-3.5" />
            <span>RECENT GALLERY ARCHIVE</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#E5E5E5] mb-3">
            Recent <span className="text-[#D4AF37] italic font-serif">Gallery</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#A3A3A3] font-light max-w-2xl mx-auto tracking-wide leading-relaxed">
            Every frame immortalizes heartfelt memories captured across Lucknow and royal destinations. Click any photograph to view in high-resolution cinema mode.
          </p>
        </div>

        {/* Category Filter Buttons Bar */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-4 py-1.5 text-[10px] uppercase tracking-widest font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'border border-[#D4AF37] text-black bg-[#D4AF37] font-bold'
                    : 'bg-[#111111] text-[#E5E5E5]/70 hover:text-[#D4AF37] hover:bg-[#1a1a1a] border border-white/5'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        {filteredPhotos.length === 0 ? (
          <div className="text-center py-16 bg-[#111111] border border-white/5 p-8">
            <Camera className="w-10 h-10 text-[#D4AF37]/60 mx-auto mb-3" />
            <p className="font-serif text-lg text-[#E5E5E5]">No photographs found for this category</p>
            <button
              onClick={() => setActiveCategory('ALL')}
              className="mt-4 px-4 py-2 bg-[#D4AF37] text-black text-[10px] uppercase font-bold tracking-widest"
            >
              View All Photos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPhotos.map((photo) => (
              <div
                key={photo.id}
                onClick={() => handleOpenLightbox(photo)}
                className="group relative bg-[#1a1a1a] border border-white/10 overflow-hidden cursor-pointer transition-all duration-300 hover:border-[#D4AF37]/60 shadow-xl"
              >
                {/* Photo Display */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0A0A0A]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    onError={(e) => {
                      if (photo.fallbackSrc && e.currentTarget.src !== photo.fallbackSrc) {
                        e.currentTarget.src = photo.fallbackSrc;
                      }
                    }}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Top Category Badge */}
                  <div className="absolute top-2.5 left-2.5 z-10">
                    <span className="px-2 py-0.5 bg-black/80 backdrop-blur-sm border border-[#D4AF37]/40 text-[9px] uppercase font-semibold tracking-widest text-[#D4AF37]">
                      {photo.category}
                    </span>
                  </div>

                  {/* Quick Expand Icon in Corner */}
                  <div className="absolute top-2.5 right-2.5 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <div className="w-7 h-7 bg-black/80 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37]">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Subtle Gold Hue Overlay on Hover */}
                  <div className="absolute inset-0 bg-[#D4AF37]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </div>

                {/* Bottom Content Area */}
                <div className="p-4 relative bg-[#0D0D0D] border-t border-white/5">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-serif text-base font-normal text-[#E5E5E5] group-hover:text-[#D4AF37] transition-colors leading-snug">
                        {photo.title}
                      </h3>
                      {photo.subtitle && (
                        <p className="text-[11px] text-[#A3A3A3] mt-0.5 font-serif italic">
                          {photo.subtitle}
                        </p>
                      )}
                    </div>
                    <div className="p-1.5 border border-white/10 text-[#D4AF37] shrink-0 ml-2 group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black transition-colors">
                      <Eye className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Location & Studio Stamp */}
                  <div className="mt-3 pt-2.5 border-t border-white/5 flex items-center justify-between text-[9px] text-[#A3A3A3] uppercase tracking-widest">
                    <span>SF STUDIO · LUCKNOW</span>
                    <span className="text-[#D4AF37]">Enlarge</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bottom CTA for Custom Shoot */}
        <div className="mt-14 text-center">
          <div className="inline-block p-6 bg-[#0A0A0A] border border-[#D4AF37]/30 max-w-2xl mx-auto shadow-2xl">
            <p className="font-serif text-xl text-[#E5E5E5] mb-1 font-normal">
              Want your wedding story documented with timeless cinematic excellence?
            </p>
            <p className="text-xs text-[#A3A3A3] mb-4 font-light">
              Connect directly with Owner Sushil Kumar to check date availability & custom packages.
            </p>
            <button
              onClick={() => onOpenEnquiry()}
              className="px-6 py-2.5 border border-[#D4AF37] bg-[#D4AF37] text-black text-[10px] uppercase font-bold tracking-widest hover:bg-[#e2bf4e] transition-colors cursor-pointer"
            >
              Book Your Wedding Dates
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <Lightbox
        photos={filteredPhotos}
        currentIndex={selectedPhotoIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(idx) => setSelectedPhotoIndex(idx)}
        onEnquirePhoto={(photo) => onOpenEnquiry(photo.category)}
      />
    </section>
  );
};

