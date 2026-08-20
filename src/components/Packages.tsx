import React from 'react';
import { weddingPackages } from '../data/servicesData';
import { Sparkles, Check, Crown, ArrowRight, ShieldCheck } from 'lucide-react';

interface PackagesProps {
  onOpenEnquiry: (serviceName?: string) => void;
}

export const Packages: React.FC<PackagesProps> = ({ onOpenEnquiry }) => {
  return (
    <section id="collections" className="py-24 bg-[#080808] border-y border-[#D4AF37]/20 relative overflow-hidden">
      {/* Golden Lighting Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#D4AF37]/5 blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 border border-[#D4AF37]/30 bg-[#050505] text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] mb-3">
            <Crown className="w-3.5 h-3.5" />
            <span>BESPOKE WEDDING COLLECTIONS</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#E5E5E5] mb-3">
            Curated Coverage <span className="text-[#D4AF37] italic font-serif">Tiers & Inclusions</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#A3A3A3] font-light max-w-2xl mx-auto tracking-wide leading-relaxed">
            Transparent, all-inclusive luxury photography & cinematography packages customized to your wedding scale and personal vision.
          </p>
        </div>

        {/* 3 Packages Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {weddingPackages.map((pkg) => {
            const isPopular = pkg.popular;
            return (
              <div
                key={pkg.id}
                className={`relative p-8 flex flex-col justify-between transition-all duration-300 ${
                  isPopular
                    ? 'bg-[#0F0F0F] border border-[#D4AF37] shadow-[0_0_40px_rgba(212,175,55,0.15)] lg:-translate-y-2'
                    : 'bg-[#0D0D0D] border border-white/10 hover:border-white/20'
                }`}
              >
                {/* Popular Badge on Gold package */}
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-0.5 bg-[#D4AF37] text-black text-[9px] font-bold uppercase tracking-[0.25em] shadow-md flex items-center space-x-1">
                    <Sparkles className="w-3 h-3" />
                    <span>MOST POPULAR CHOICE</span>
                  </div>
                )}

                <div>
                  {/* Tier Subtitle */}
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-serif uppercase tracking-[0.3em] text-[#D4AF37] font-semibold">
                      {pkg.tier}
                    </span>
                    <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                  </div>

                  {/* Package Title */}
                  <h3 className="font-serif text-2xl font-normal text-[#E5E5E5] mb-2">
                    {pkg.name}
                  </h3>

                  <p className="text-xs text-[#A3A3A3] mb-4 italic font-serif leading-relaxed">
                    {pkg.tagline}
                  </p>

                  <div className="p-2.5 bg-[#050505] border border-white/5 mb-6 text-center">
                    <span className="text-[10px] uppercase tracking-widest text-[#A3A3A3] font-light">
                      Ideal for: <strong className="text-[#D4AF37] font-medium">{pkg.idealFor}</strong>
                    </span>
                  </div>

                  {/* Deliverables Checklist */}
                  <div className="space-y-2.5 pt-2 mb-8">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#E5E5E5]">
                      Package Deliverables:
                    </p>
                    {pkg.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start space-x-2.5 text-xs text-[#D4D4D4] font-light leading-relaxed">
                        <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Button */}
                <div className="pt-4 border-t border-white/10">
                  <button
                    onClick={() => onOpenEnquiry(pkg.name)}
                    className={`w-full py-3 text-[10px] font-bold uppercase tracking-widest transition-all flex items-center justify-center space-x-2 cursor-pointer ${
                      isPopular
                        ? 'bg-[#D4AF37] text-black hover:bg-[#e2bf4e]'
                        : 'border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black'
                    }`}
                  >
                    <span>Request Custom Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <p className="text-[9px] text-center text-[#737373] mt-2 uppercase tracking-wider">
                    Custom installments & flexible dates available
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
