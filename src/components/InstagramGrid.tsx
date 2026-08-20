import React from 'react';
import { galleryPhotos } from '../data/galleryData';
import { Instagram, ArrowUpRight, Heart, MessageCircle } from 'lucide-react';

export const InstagramGrid: React.FC = () => {
  // Use first 6 user photos for Instagram feed
  const instaPhotos = galleryPhotos.slice(0, 6);

  return (
    <section className="py-20 bg-[#080808] border-y border-[#D4AF37]/20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 border border-[#D4AF37]/30 bg-[#050505] text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] mb-3">
            <Instagram className="w-3.5 h-3.5" />
            <span>CONNECT WITH US ON INSTAGRAM</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#E5E5E5] mb-2">
            Follow <span className="text-[#D4AF37] italic font-serif">@sfstudio.lucknow</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#A3A3A3] font-light">
            Sneak peeks, wedding reels, behind-the-scenes magic, and latest work from Sushil Kumar.
          </p>
        </div>

        {/* 6-Photo Instagram Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
          {instaPhotos.map((photo) => (
            <a
              key={photo.id}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square bg-[#111111] border border-white/10 overflow-hidden block hover:border-[#D4AF37]/60 transition-colors"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                onError={(e) => {
                  if (photo.fallbackSrc && e.currentTarget.src !== photo.fallbackSrc) {
                    e.currentTarget.src = photo.fallbackSrc;
                  }
                }}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />

              {/* Hover Overlay with Heart & Instagram Icon */}
              <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center space-y-1 p-2 text-center">
                <Instagram className="w-4 h-4 text-[#D4AF37] mb-1" />
                <span className="text-[9px] font-bold uppercase tracking-widest text-[#D4AF37] line-clamp-1">
                  {photo.category}
                </span>
                <div className="flex items-center space-x-2 text-[10px] text-[#A3A3A3] mt-1">
                  <span className="flex items-center space-x-0.5">
                    <Heart className="w-3 h-3 text-[#D4AF37] fill-[#D4AF37]" />
                    <span>540+</span>
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Follow Button */}
        <div className="text-center">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-7 py-3 border border-[#D4AF37] text-[#D4AF37] text-[10px] font-bold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-black transition-colors"
          >
            <Instagram className="w-3.5 h-3.5" />
            <span>FOLLOW SF STUDIO</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
