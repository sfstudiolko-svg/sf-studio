import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Introduction } from './components/Introduction';
import { Gallery } from './components/Gallery';
import { Services } from './components/Services';
import { Process } from './components/Process';
import { Packages } from './components/Packages';
import { WhyChooseUs } from './components/WhyChooseUs';
import { InstagramGrid } from './components/InstagramGrid';
import { Testimonials } from './components/Testimonials';
import { EnquiryForm } from './components/EnquiryForm';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { MessageCircle } from 'lucide-react';

export default function App() {
  const [selectedServiceForEnquiry, setSelectedServiceForEnquiry] = useState<string | undefined>(undefined);

  const handleOpenEnquiry = (serviceName?: string) => {
    setSelectedServiceForEnquiry(serviceName);
    const enquiryEl = document.getElementById('enquiry');
    if (enquiryEl) {
      enquiryEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#E5E5E5] font-sans relative selection:bg-[#D4AF37] selection:text-black">
      {/* Fixed Header */}
      <Header onOpenEnquiry={handleOpenEnquiry} />

      {/* Main Sections Content */}
      <main>
        {/* 1. Hero Section */}
        <Hero onOpenEnquiry={handleOpenEnquiry} />

        {/* 2. Introduction / About Studio & Sushil Kumar */}
        <Introduction />

        {/* 3. Photo Gallery with Filters and Lightbox */}
        <Gallery onOpenEnquiry={handleOpenEnquiry} />

        {/* 4. Functions & Services */}
        <Services onOpenEnquiry={handleOpenEnquiry} />

        {/* 5. Wedding Experience / Process (01 Connect, 02 Plan, 03 Capture, 04 Deliver) */}
        <Process />

        {/* 6. Wedding Collections / Packages */}
        <Packages onOpenEnquiry={handleOpenEnquiry} />

        {/* 7. Why Choose SF Studio */}
        <WhyChooseUs />

        {/* 8. Instagram Social Grid */}
        <InstagramGrid />

        {/* 9. Testimonials */}
        <Testimonials />

        {/* 10. Booking & Enquiry Form */}
        <EnquiryForm initialService={selectedServiceForEnquiry} />

        {/* 11. Contact Section & Studio Address */}
        <Contact />
      </main>

      {/* 12. Footer */}
      <Footer />

      {/* Floating WhatsApp Quick Action Button */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3">
        <a
          href="https://wa.me/918853786672?text=Hello%20Sushil%20Kumar%20ji,%20I%20am%20interested%20in%20wedding%20photography%20services%20from%20SF%20Studio."
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:scale-105 transition-transform duration-300"
          aria-label="Chat on WhatsApp with Sushil Kumar"
        >
          <MessageCircle className="w-6 h-6 fill-white text-[#25D366]" />
          <span className="sr-only">WhatsApp SF Studio</span>
        </a>
      </div>
    </div>
  );
}
