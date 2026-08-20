import React from 'react';
import { Camera, Calendar, Phone, Sparkles, MapPin, ArrowRight } from 'lucide-react';

interface HeroProps {
  onOpenEnquiry: (serviceName?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenEnquiry }) => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden bg-[#050505] text-[#E5E5E5]"
    >
      {/* Cinematic Background Gradient Layers */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-b from-[#D4AF37]/15 via-transparent to-transparent blur-[140px]" />
        <div className="absolute top-1/3 -left-40 w-96 h-96 bg-[#D4AF37]/5 blur-[120px]" />
        <div className="absolute bottom-10 -right-40 w-96 h-96 bg-[#D4AF37]/5 blur-[120px]" />
        {/* Subtle Luxury Grid Lines */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(#D4AF37 1px, transparent 1px)`,
            backgroundSize: '36px 36px'
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        {/* Top Heritage Badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-1 border border-[#D4AF37]/30 bg-[#0A0A0A] mb-6 text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.15)]">
          <Sparkles className="w-3 h-3 text-[#D4AF37]" />
          <span>Lucknow's Premier Wedding Cinematography</span>
          <span className="w-1 h-1 bg-[#D4AF37]" />
          <span className="text-[#A3A3A3]">By Sushil Kumar</span>
        </div>

        {/* Main Studio Title */}
        <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-normal tracking-widest text-[#E5E5E5] mb-2 leading-none">
          SF STUDIO
        </h1>

        {/* Owner Credit Banner */}
        <div className="mb-6">
          <div className="inline-block px-5 py-1.5 border border-[#D4AF37]/30 bg-[#080808]">
            <p className="font-serif text-base sm:text-xl text-[#D4AF37] tracking-widest uppercase">
              By <span className="text-white font-bold tracking-[0.25em]">Sushil Kumar</span>
            </p>
          </div>
        </div>

        {/* Subtitle & Tagline */}
        <p className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-[#D4AF37] max-w-3xl mx-auto mb-6 font-normal leading-tight">
          "Capturing timeless moments with cinematic excellence."
        </p>

        <p className="text-xs sm:text-sm text-[#A3A3A3] font-light max-w-xl mx-auto mb-8 tracking-wide leading-relaxed">
          Preserving sacred vows, emotional heirlooms, and royal celebrations across Lucknow and premier destination venues.
        </p>

        {/* Function Tags Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto mb-10 text-[9px] sm:text-[10px] tracking-[0.25em] uppercase font-medium text-[#E5E5E5]/90">
          <span className="px-3 py-1 bg-[#111111] border border-white/10 text-[#D4AF37]">Wedding</span>
          <span className="px-3 py-1 bg-[#111111] border border-white/10">Engagement</span>
          <span className="px-3 py-1 bg-[#111111] border border-white/10">Reception</span>
          <span className="px-3 py-1 bg-[#111111] border border-white/10">Haldi</span>
          <span className="px-3 py-1 bg-[#111111] border border-white/10">Mehndi</span>
          <span className="px-3 py-1 bg-[#111111] border border-white/10">Birthday Party</span>
          <span className="px-3 py-1 bg-[#111111] border border-white/10 text-[#D4AF37]">Pre-Wedding</span>
        </div>

        {/* Call-to-Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <a
            href="#gallery"
            className="w-full sm:w-auto px-7 py-3.5 border border-[#D4AF37] text-[#D4AF37] text-[11px] uppercase tracking-widest hover:bg-[#D4AF37] hover:text-black transition-colors flex items-center justify-center space-x-2 font-medium"
          >
            <Camera className="w-4 h-4 text-[#D4AF37]" />
            <span>View Portfolio</span>
          </a>

          <button
            onClick={() => onOpenEnquiry()}
            className="w-full sm:w-auto px-7 py-3.5 bg-[#D4AF37] text-black text-[11px] font-bold uppercase tracking-widest hover:bg-[#e2bf4e] transition-colors flex items-center justify-center space-x-2 cursor-pointer shadow-[0_0_20px_rgba(212,175,55,0.25)]"
          >
            <Calendar className="w-4 h-4" />
            <span>Check Wedding Dates</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href="https://wa.me/918853786672?text=Hello%20Sushil%20Kumar%20ji,%20I%20saw%20SF%20Studio%20website%20and%20want%20to%20know%20about%20booking%20and%20rates."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-3.5 border border-[#25D366]/50 bg-[#0c140e] text-[#4ade80] text-[11px] font-semibold uppercase tracking-wider hover:bg-[#25D366]/20 transition-all flex items-center justify-center space-x-2"
          >
            <Phone className="w-3.5 h-3.5 text-[#25D366]" />
            <span>WhatsApp: +91 8853786672</span>
          </a>
        </div>

        {/* Feature Highlights Ribbon */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-8 border-t border-[#D4AF37]/20 max-w-4xl mx-auto">
          <div className="p-4 bg-[#0A0A0A] border border-white/5 text-center">
            <p className="font-serif text-2xl sm:text-3xl text-[#D4AF37]">500+</p>
            <p className="text-[10px] uppercase tracking-widest text-[#A3A3A3] mt-1">Dream Weddings Shot</p>
          </div>
          <div className="p-4 bg-[#0A0A0A] border border-white/5 text-center">
            <p className="font-serif text-2xl sm:text-3xl text-[#D4AF37]">10+ Yrs</p>
            <p className="text-[10px] uppercase tracking-widest text-[#A3A3A3] mt-1">Visual Artistry</p>
          </div>
          <div className="p-4 bg-[#0A0A0A] border border-white/5 text-center">
            <p className="font-serif text-2xl sm:text-3xl text-[#D4AF37]">4K Cinema</p>
            <p className="text-[10px] uppercase tracking-widest text-[#A3A3A3] mt-1">Multi-Cam & Drones</p>
          </div>
          <div className="p-4 bg-[#0A0A0A] border border-white/5 text-center">
            <p className="font-serif text-2xl sm:text-3xl text-[#D4AF37]">Lucknow</p>
            <p className="text-[10px] uppercase tracking-widest text-[#A3A3A3] mt-1">Gulmarg Apartment</p>
          </div>
        </div>

        {/* Location Info Banner */}
        <div className="mt-8 flex items-center justify-center text-[11px] text-[#A3A3A3] space-x-2 tracking-wider">
          <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Dainik Jagran Chauraha, Gulmarg Apartment, First Floor, Lucknow, UP</span>
        </div>
      </div>
    </section>
  );
};
