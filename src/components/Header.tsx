import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X, Camera } from 'lucide-react';

interface HeaderProps {
  onOpenEnquiry: (serviceName?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenEnquiry }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Services', href: '#services' },
    { label: 'Experience', href: '#process' },
    { label: 'Collections', href: '#collections' },
    { label: 'Why SF', href: '#why-choose' },
    { label: 'Reviews', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#D4AF37]/30 shadow-2xl py-3'
          : 'bg-gradient-to-b from-[#050505]/95 via-[#050505]/80 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Studio & Owner Branding */}
          <a
            href="#home"
            className="group flex items-center space-x-3 text-left focus:outline-none"
            aria-label="SF STUDIO Home"
          >
            <div className="w-9 h-9 rounded-full border border-[#D4AF37]/50 bg-[#111111] flex items-center justify-center text-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.25)] group-hover:scale-105 transition-transform duration-300">
              <Camera className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-baseline space-x-1.5">
                <span className="font-serif text-2xl font-normal tracking-widest text-[#D4AF37] leading-tight group-hover:text-white transition-colors">
                  SF STUDIO
                </span>
              </div>
              <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] text-[#E5E5E5]/80 font-medium">
                By <span className="text-[#D4AF37] font-semibold">Sushil Kumar</span>
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6 text-[11px] uppercase tracking-widest font-medium">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[#E5E5E5]/75 hover:text-[#D4AF37] transition-colors py-1 relative hover:after:w-full after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#D4AF37] after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Quick Actions (Call & WhatsApp & Book) */}
          <div className="hidden sm:flex items-center space-x-3">
            <a
              href="tel:+918853786672"
              className="px-3.5 py-1.5 rounded-none border border-[#D4AF37]/30 text-[#D4AF37] text-[10px] font-semibold uppercase tracking-widest flex items-center space-x-1.5 hover:bg-[#D4AF37]/10 transition-colors"
              title="Call SF Studio"
            >
              <Phone className="w-3 h-3" />
              <span>+91 8853786672</span>
            </a>

            <button
              onClick={() => onOpenEnquiry()}
              className="px-5 py-1.5 rounded-none border border-[#D4AF37] bg-transparent text-[#D4AF37] text-[10px] font-bold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-black transition-colors shadow-sm cursor-pointer"
            >
              Book Enquiry
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex lg:hidden items-center space-x-2">
            <a
              href="https://wa.me/918853786672?text=Hello%20SF%20Studio%20by%20Sushil%20Kumar,%20I%20would%20like%20to%20enquire%20about%20photography%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366]/10"
              aria-label="WhatsApp SF Studio"
            >
              <MessageCircle className="w-4 h-4" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 border border-[#D4AF37]/30 text-[#D4AF37] hover:bg-[#111111] focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0A0A0A] border-b border-[#D4AF37]/30 px-6 py-6 space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="pb-3 border-b border-[#D4AF37]/10">
            <p className="text-xs uppercase tracking-[0.3em] text-[#D4AF37]">SF STUDIO • LUCKNOW</p>
            <p className="text-xs text-[#E5E5E5]/80 font-light mt-0.5">Owner: Sushil Kumar</p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[10px] uppercase tracking-widest text-[#E5E5E5] hover:text-[#D4AF37] py-2 px-3 bg-[#111111] border border-white/5"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-col space-y-2">
            <a
              href="tel:+918853786672"
              className="w-full py-2.5 text-center border border-[#D4AF37]/30 text-[#D4AF37] text-[10px] font-semibold uppercase tracking-widest flex items-center justify-center space-x-2"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call: +91 8853786672</span>
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEnquiry();
              }}
              className="w-full py-2.5 bg-[#D4AF37] text-black text-[10px] font-bold uppercase tracking-widest text-center"
            >
              Book Wedding Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
