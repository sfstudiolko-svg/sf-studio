import React from 'react';
import { testimonialsList } from '../data/servicesData';
import { Star, Quote, Heart } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-[#050505] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 border border-[#D4AF37]/30 bg-[#0A0A0A] text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] mb-3">
            <Heart className="w-3.5 h-3.5" />
            <span>KIND WORDS FROM OUR COUPLES</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#E5E5E5] mb-3">
            Love Notes & <span className="text-[#D4AF37] italic font-serif">Heartfelt Praise</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#A3A3A3] font-light max-w-2xl mx-auto tracking-wide leading-relaxed">
            Real experiences from families and couples who entrusted their once-in-a-lifetime celebrations to SF Studio and Sushil Kumar.
          </p>
        </div>

        {/* Testimonials 3-Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonialsList.map((test) => (
            <div
              key={test.id}
              className="p-7 bg-[#111111] border border-white/5 flex flex-col justify-between hover:border-[#D4AF37]/40 hover:bg-[#161616] transition-all duration-300 relative group"
            >
              <div>
                {/* 5-Star Rating & Quote Icon */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center space-x-1">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-[#D4AF37]/30 group-hover:text-[#D4AF37] transition-colors" />
                </div>

                {/* Quote Text */}
                <p className="font-serif italic text-sm text-[#D4D4D4] leading-relaxed mb-6 font-normal">
                  "{test.quote}"
                </p>
              </div>

              {/* Couple & Venue Details */}
              <div className="pt-4 border-t border-white/5">
                <h4 className="font-serif text-base font-normal text-[#E5E5E5] group-hover:text-[#D4AF37] transition-colors">
                  {test.couple}
                </h4>
                <p className="text-[11px] text-[#D4AF37] font-medium mt-0.5 uppercase tracking-wider">
                  {test.event}
                </p>
                <p className="text-[10px] text-[#A3A3A3] mt-0.5 font-light">
                  {test.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
