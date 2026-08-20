import React from 'react';
import { servicesList } from '../data/servicesData';
import { Sparkles, ArrowUpRight, Check } from 'lucide-react';

interface ServicesProps {
  onOpenEnquiry: (serviceName?: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onOpenEnquiry }) => {
  return (
    <section id="services" className="py-24 bg-[#080808] relative overflow-hidden border-t border-[#D4AF37]/20">
      {/* Background Lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 border border-[#D4AF37]/30 bg-[#050505] text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>OUR SIGNATURE SERVICES</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#E5E5E5] mb-3">
            Our <span className="text-[#D4AF37] italic font-serif">Services</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#A3A3A3] font-light tracking-wide max-w-2xl mx-auto leading-relaxed">
            From royal multi-day weddings to intimate pre-wedding romances and milestone celebrations, SF Studio offers complete 4K cinematography and candid photography.
          </p>
        </div>

        {/* 8 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {servicesList.map((service, index) => (
            <div
              key={service.id}
              className="group relative bg-[#111111] border border-white/5 p-6 flex flex-col justify-between transition-all duration-300 hover:border-[#D4AF37]/40 hover:bg-[#161616]"
            >
              {/* Top Row: Icon + Number */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 border border-[#D4AF37]/40 rounded-full flex items-center justify-center text-[#D4AF37] text-base group-hover:bg-[#D4AF37] group-hover:text-black transition-all">
                    <i className={service.icon} />
                  </div>
                  <span className="font-serif text-xs text-[#D4AF37]/60 tracking-widest">
                    0{index + 1}
                  </span>
                </div>

                {/* Service Title & Tagline */}
                <h3 className="font-serif text-xl font-normal text-[#E5E5E5] group-hover:text-[#D4AF37] transition-colors mb-1.5">
                  {service.title}
                </h3>

                <p className="text-[11px] font-medium text-[#D4AF37] mb-3 uppercase tracking-wider">
                  {service.tagline}
                </p>

                <p className="text-xs text-[#A3A3A3] leading-relaxed mb-6 font-light">
                  {service.description}
                </p>

                {/* Service Features Pill List */}
                <div className="space-y-1.5 pt-3 border-t border-white/5 mb-6">
                  {service.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center space-x-2 text-[11px] text-[#D4D4D4] font-light">
                      <Check className="w-3 h-3 text-[#D4AF37] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Action Button */}
              <button
                onClick={() => onOpenEnquiry(service.title)}
                className="w-full py-2 border border-[#D4AF37]/30 text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
              >
                <span>Book Service</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

