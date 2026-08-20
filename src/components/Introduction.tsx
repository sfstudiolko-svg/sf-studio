import React from 'react';
import { Camera, Sparkles, Award, Film, HeartHandshake } from 'lucide-react';

export const Introduction: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#080808] border-y border-[#D4AF37]/20 relative overflow-hidden">
      {/* Decorative Golden Ambient Accent */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#D4AF37]/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-[#D4AF37]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Visual Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md">
              {/* Luxury Frame Container */}
              <div className="p-3 bg-[#0A0A0A] shadow-2xl border border-[#D4AF37]/30">
                <div className="relative overflow-hidden bg-[#111111] aspect-[4/5] flex flex-col justify-between p-8 border border-white/5">
                  {/* Subtle Vector Background */}
                  <div className="absolute inset-0 opacity-5 flex items-center justify-center pointer-events-none">
                    <Camera className="w-64 h-64 text-[#D4AF37]" />
                  </div>

                  {/* Top Badge */}
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="text-[9px] tracking-[0.3em] text-[#D4AF37] uppercase border border-[#D4AF37]/40 px-3 py-1 bg-[#050505]/90">
                      MASTER ARCHIVE
                    </span>
                    <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                  </div>

                  {/* Center Emblem */}
                  <div className="relative z-10 my-auto text-center py-6">
                    <div className="w-16 h-16 mx-auto border border-[#D4AF37]/50 bg-[#050505] flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                      <Camera className="w-8 h-8 text-[#D4AF37]" />
                    </div>
                    <h3 className="font-serif text-3xl font-normal tracking-widest text-[#E5E5E5]">
                      SUSHIL KUMAR
                    </h3>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] mt-1 font-semibold">
                      Founder & Lead Cinematographer
                    </p>
                    <div className="w-12 h-[1px] bg-[#D4AF37]/40 mx-auto mt-4" />
                  </div>

                  {/* Bottom Studio Info */}
                  <div className="relative z-10 text-center bg-[#050505]/90 p-3 border border-white/5">
                    <p className="text-xs text-[#E5E5E5] font-light">
                      Dainik Jagran Chauraha, Gulmarg Apartment
                    </p>
                    <p className="text-[10px] text-[#A3A3A3] tracking-widest uppercase mt-0.5">
                      First Floor, Lucknow, UP • +91 8853786672
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-4 -right-4 bg-[#D4AF37] text-black p-3 font-serif text-center shadow-2xl border border-black">
                <p className="text-[9px] font-bold tracking-widest uppercase">100% Client</p>
                <p className="text-[11px] font-bold tracking-wider uppercase">Satisfaction</p>
              </div>
            </div>
          </div>

          {/* Right Narrative Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-semibold">
              <span className="w-6 h-[1px] bg-[#D4AF37]" />
              <span>About SF Studio & The Vision</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#E5E5E5] leading-tight">
              Capturing Unspoken Emotion, Sacred Rituals & <span className="text-[#D4AF37] italic font-serif">Royal Legacies</span>
            </h2>

            <p className="text-[#E5E5E5]/90 text-base sm:text-lg leading-relaxed font-light">
              Founded and spearheaded by <span className="text-[#D4AF37] font-semibold">Sushil Kumar</span>, <span className="text-white font-medium">SF STUDIO</span> stands at the pinnacle of luxury wedding cinematography and candid photography in Lucknow and across Uttar Pradesh.
            </p>

            <p className="text-[#A3A3A3] text-sm leading-relaxed font-light">
              We understand that an Indian wedding is a confluence of emotions, sacred traditions, family reunions, and once-in-a-lifetime vows. From the vibrant energy of the Haldi and Mehndi to the quiet majesty of the Varmala and the heartfelt tears of the Bidaai, our team works unobtrusively to craft timeless heirloom films and photographs that your generations will cherish forever.
            </p>

            {/* Core Values / Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-start space-x-3 p-3.5 bg-[#111111] border border-white/5">
                <div className="w-8 h-8 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#E5E5E5]">Award-Grade Optics</h4>
                  <p className="text-xs text-[#A3A3A3] mt-0.5 font-light">Sony FX Cinema, prime lenses & calibrated 4K drone cinematography.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3.5 bg-[#111111] border border-white/5">
                <div className="w-8 h-8 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
                  <Film className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#E5E5E5]">Editorial Grading</h4>
                  <p className="text-xs text-[#A3A3A3] mt-0.5 font-light">True-to-life skin tones and cinematic Hollywood color timing.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3.5 bg-[#111111] border border-white/5">
                <div className="w-8 h-8 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
                  <HeartHandshake className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#E5E5E5]">Personalized Care</h4>
                  <p className="text-xs text-[#A3A3A3] mt-0.5 font-light">Every wedding handled directly with Sushil Kumar’s personal oversight.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3.5 bg-[#111111] border border-white/5">
                <div className="w-8 h-8 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
                  <Camera className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#E5E5E5]">Full Spectrum</h4>
                  <p className="text-xs text-[#A3A3A3] mt-0.5 font-light">From intimate pre-weddings to multi-day royal destination weddings.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

