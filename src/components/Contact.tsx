import React from 'react';
import { MapPin, Phone, MessageCircle, Clock, ExternalLink, Camera } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-[#050505] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 border border-[#D4AF37]/30 bg-[#0A0A0A] text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] mb-3">
            <MapPin className="w-3.5 h-3.5" />
            <span>VISIT OUR STUDIO IN LUCKNOW</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#E5E5E5] mb-3">
            Contact & Studio <span className="text-[#D4AF37] italic font-serif">Location</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#A3A3A3] font-light max-w-2xl mx-auto tracking-wide leading-relaxed">
            We welcome you to visit our studio lounge to view physical heirloom albums, discuss custom storyboards, and finalize your wedding dates.
          </p>
        </div>

        {/* Contact Info & Map Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Studio Card */}
          <div className="lg:col-span-6 p-8 sm:p-10 bg-[#0D0D0D] border border-white/10 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
              <Camera className="w-48 h-48 text-[#D4AF37]" />
            </div>

            <div>
              {/* Studio Header */}
              <div className="mb-6">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-semibold">
                  PREMIUM WEDDING PHOTOGRAPHY & FILMS
                </span>
                <h3 className="font-serif text-3xl font-normal text-[#E5E5E5] mt-1">
                  SF STUDIO
                </h3>
                <div className="inline-block mt-2 px-3 py-0.5 bg-[#050505] border border-white/10">
                  <p className="font-serif text-sm text-[#D4AF37]">
                    Owner: <strong className="font-medium text-[#E5E5E5]">SUSHIL KUMAR</strong>
                  </p>
                </div>
              </div>

              {/* Contact Cards List */}
              <div className="space-y-4 pt-4 border-t border-white/10">
                {/* Address Card */}
                <div className="flex items-start space-x-3.5">
                  <div className="p-2.5 bg-[#050505] border border-white/10 text-[#D4AF37] shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">
                      Studio Address
                    </h4>
                    <p className="text-sm text-[#E5E5E5] font-light mt-0.5 leading-snug">
                      Dainik Jagran Chauraha, Gulmarg Apartment,
                    </p>
                    <p className="text-xs text-[#A3A3A3] font-light">
                      First Floor, Lucknow, Uttar Pradesh
                    </p>
                  </div>
                </div>

                {/* Phone & WhatsApp Card */}
                <div className="flex items-start space-x-3.5">
                  <div className="p-2.5 bg-[#050505] border border-white/10 text-[#D4AF37] shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">
                      Direct Phone & WhatsApp
                    </h4>
                    <a
                      href="tel:+918853786672"
                      className="text-base font-normal font-serif text-[#D4AF37] hover:underline block mt-0.5"
                    >
                      +91 8853786672
                    </a>
                    <p className="text-[10px] text-[#A3A3A3] font-light">
                      Direct line with Owner Sushil Kumar
                    </p>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start space-x-3.5">
                  <div className="p-2.5 bg-[#050505] border border-white/10 text-[#D4AF37] shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">
                      Studio Timings & Appointments
                    </h4>
                    <p className="text-xs text-[#E5E5E5] font-light mt-0.5">
                      Monday – Sunday: 10:00 AM – 9:00 PM
                    </p>
                    <p className="text-[10px] text-[#A3A3A3] font-light">
                      (Prior appointment recommended for album viewing)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="pt-6 flex flex-col sm:flex-row gap-3 mt-6 border-t border-white/10">
              <a
                href="tel:+918853786672"
                className="flex-1 py-3 px-4 bg-[#D4AF37] text-black text-[10px] font-bold uppercase tracking-widest hover:bg-[#e2bf4e] transition-all flex items-center justify-center space-x-2"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call +91 8853786672</span>
              </a>

              <a
                href="https://wa.me/918853786672?text=Hello%20Sushil%20Kumar%20ji,%20I%20want%20to%20visit%20SF%20Studio%20in%20Gulmarg%20Apartment%20Lucknow."
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 border border-[#D4AF37] text-[#D4AF37] text-[10px] font-bold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-black transition-all flex items-center justify-center space-x-2"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Studio</span>
              </a>
            </div>
          </div>

          {/* Right Map & Directions Card */}
          <div className="lg:col-span-6 bg-[#0D0D0D] border border-white/10 p-6 flex flex-col justify-between">
            {/* Map Frame / Visual */}
            <div className="relative w-full h-72 sm:h-80 bg-[#050505] border border-white/5 flex flex-col items-center justify-center p-6 text-center">
              {/* Map Graphic Overlay */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `radial-gradient(#D4AF37 1px, transparent 1px)`,
                  backgroundSize: '20px 20px'
                }}
              />

              <div className="relative z-10 space-y-3">
                <div className="w-12 h-12 rounded-full border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] mx-auto">
                  <MapPin className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-xl font-normal text-[#E5E5E5]">
                  SF STUDIO • LUCKNOW
                </h4>
                <p className="text-xs text-[#A3A3A3] max-w-xs mx-auto font-light leading-relaxed">
                  Dainik Jagran Chauraha, Gulmarg Apartment, First Floor, Lucknow, Uttar Pradesh
                </p>
                <a
                  href="https://maps.google.com/?q=Dainik+Jagran+Chauraha+Lucknow+Uttar+Pradesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-5 py-2 border border-[#D4AF37] text-[10px] text-[#D4AF37] font-bold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-black transition-all mt-2"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Quick Landmarks */}
            <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-2 gap-3 text-xs text-[#A3A3A3]">
              <div className="p-3 bg-[#050505] border border-white/5">
                <span className="block font-bold text-[#D4AF37] uppercase text-[9px] tracking-wider">Landmark</span>
                <span className="text-xs text-[#E5E5E5]">Dainik Jagran Chauraha</span>
              </div>
              <div className="p-3 bg-[#050505] border border-white/5">
                <span className="block font-bold text-[#D4AF37] uppercase text-[9px] tracking-wider">Building</span>
                <span className="text-xs text-[#E5E5E5]">Gulmarg Apartment, 1st Floor</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
