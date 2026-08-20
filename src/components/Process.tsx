import React from 'react';
import { processSteps } from '../data/servicesData';
import { Sparkles } from 'lucide-react';

export const Process: React.FC = () => {
  return (
    <section id="process" className="py-24 bg-[#050505] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 border border-[#D4AF37]/30 bg-[#0A0A0A] text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>THE SF STUDIO EXPERIENCE</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#E5E5E5] mb-3">
            How We Immortalize <span className="text-[#D4AF37] italic font-serif">Your Legacy</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#A3A3A3] font-light max-w-2xl mx-auto tracking-wide leading-relaxed">
            A seamless, stress-free four-step journey from our first conversation to delivering handcrafted heirloom photobooks and cinematic 4K films.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 relative">
          {processSteps.map((step) => (
            <div
              key={step.number}
              className="relative p-6 bg-[#111111] border border-white/5 flex flex-col justify-between hover:border-[#D4AF37]/40 hover:bg-[#161616] transition-all duration-300 group"
            >
              <div>
                {/* Step Number Top */}
                <div className="flex items-center justify-between mb-5">
                  <span className="font-serif text-3xl font-normal text-[#D4AF37] tracking-widest">
                    {step.number}
                  </span>
                  <div className="w-8 h-[1px] bg-[#D4AF37]/30" />
                </div>

                {/* Step Title */}
                <h3 className="font-serif text-xl font-normal text-[#E5E5E5] group-hover:text-[#D4AF37] transition-colors mb-1">
                  {step.title}
                </h3>

                <p className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-wider mb-3">
                  {step.subtitle}
                </p>

                <p className="text-xs text-[#A3A3A3] leading-relaxed font-light">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-white/5 flex items-center text-[9px] uppercase tracking-widest text-[#A3A3A3] group-hover:text-[#D4AF37] transition-colors">
                <span>Phase {step.number}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
