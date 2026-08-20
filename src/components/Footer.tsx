import React from 'react';
import { Camera, Phone, MessageCircle, MapPin, Instagram, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] border-t border-[#D4AF37]/20 text-[#E5E5E5] pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Branding Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-white/10">
          {/* Column 1: Studio Identity & Owner */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 border border-[#D4AF37] bg-[#0A0A0A] flex items-center justify-center text-[#D4AF37]">
                <Camera className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-normal tracking-wide text-[#E5E5E5]">
                  SF STUDIO
                </h3>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
                  Owner: <span className="text-[#E5E5E5]">SUSHIL KUMAR</span>
                </p>
              </div>
            </div>

            <p className="text-xs text-[#A3A3A3] font-light leading-relaxed max-w-sm">
              Luxury wedding cinematography & candid photography based in Lucknow. Capturing sacred vows, emotional bonds, and joyous celebrations with timeless artistry.
            </p>

            <div className="pt-2 flex items-center space-x-3">
              <a
                href="tel:+918853786672"
                className="p-2.5 border border-white/10 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-colors"
                aria-label="Call SF Studio"
              >
                <Phone className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://wa.me/918853786672"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 border border-white/10 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-colors"
                aria-label="WhatsApp SF Studio"
              >
                <MessageCircle className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 border border-white/10 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-colors"
                aria-label="Instagram SF Studio"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Column 2: Functions & Services */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-serif text-xs font-normal uppercase tracking-[0.25em] text-[#D4AF37]">
              Main Services & Functions
            </h4>
            <ul className="grid grid-cols-2 gap-2 text-xs text-[#A3A3A3] font-light">
              <li><a href="#services" className="hover:text-[#D4AF37] transition-colors">• Wedding Film</a></li>
              <li><a href="#services" className="hover:text-[#D4AF37] transition-colors">• Engagement</a></li>
              <li><a href="#services" className="hover:text-[#D4AF37] transition-colors">• Reception</a></li>
              <li><a href="#services" className="hover:text-[#D4AF37] transition-colors">• Haldi Moments</a></li>
              <li><a href="#services" className="hover:text-[#D4AF37] transition-colors">• Bridal Mehndi</a></li>
              <li><a href="#services" className="hover:text-[#D4AF37] transition-colors">• Birthday Party</a></li>
              <li><a href="#services" className="hover:text-[#D4AF37] transition-colors">• Pre-Wedding Shoot</a></li>
              <li><a href="#services" className="hover:text-[#D4AF37] transition-colors">• Other Events</a></li>
            </ul>
          </div>

          {/* Column 3: Studio Location */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-xs font-normal uppercase tracking-[0.25em] text-[#D4AF37]">
              Studio Address
            </h4>
            <div className="text-xs text-[#A3A3A3] space-y-2 font-light">
              <p className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>Dainik Jagran Chauraha, Gulmarg Apartment, First Floor, Lucknow, UP</span>
              </p>
              <p className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <a href="tel:+918853786672" className="text-[#E5E5E5] hover:text-[#D4AF37] transition-colors font-medium">
                  +91 8853786672
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Function Tags Ribbon */}
        <div className="py-5 border-b border-white/10 text-center">
          <p className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-medium">
            Wedding • Engagement • Reception • Haldi • Mehndi • Pre-Wedding • Birthday Party
          </p>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#737373] gap-4">
          <p>
            © {new Date().getFullYear()} <strong className="text-[#D4AF37] font-medium">SF STUDIO</strong> by Sushil Kumar. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center space-x-1.5 px-3 py-1.5 border border-white/10 text-[#A3A3A3] hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors cursor-pointer text-[10px] uppercase tracking-wider"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>
      </div>
    </footer>
  );
};
