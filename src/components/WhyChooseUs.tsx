import React from 'react';
import { whyChoosePillars } from '../data/servicesData';
import { Sparkles, ShieldCheck } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-choose" className="py-24 bg-[#080808] border-t border-[#D4AF37]/20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 border border-[#D4AF37]/30 bg-[#050505] text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>EXCELLENCE IN EVERY FRAME</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#E5E5E5] mb-3">
            Why Discerning Couples Choose <span className="text-[#D4AF37] italic font-serif">SF Studio</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#A3A3A3] font-light max-w-2xl mx-auto tracking-wide leading-relaxed">
            Our unwavering commitment to artistic finesse, emotional authenticity, and technical mastery ensures your wedding memories shine forever.
          </p>
        </div>

        {/* 6 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {whyChoosePillars.map((pillar, idx) => (
            <div
              key={idx}
              className="p-6 bg-[#111111] border border-white/5 hover:border-[#D4AF37]/40 hover:bg-[#161616] transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 border border-[#D4AF37]/30 rounded-full flex items-center justify-center text-[#D4AF37] text-base mb-5 group-hover:bg-[#D4AF37] group-hover:text-black transition-all">
                  <i className={pillar.icon} />
                </div>

                <h3 className="font-serif text-lg font-normal text-[#E5E5E5] group-hover:text-[#D4AF37] transition-colors mb-2 tracking-wide">
                  {pillar.title}
                </h3>

                <p className="text-xs text-[#A3A3A3] leading-relaxed font-light">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-white/5 flex items-center justify-between text-[9px] uppercase font-bold tracking-widest text-[#A3A3A3] group-hover:text-[#D4AF37]">
                <span>SF STUDIO PILLAR 0{idx + 1}</span>
                <Sparkles className="w-3 h-3 text-[#D4AF37]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
