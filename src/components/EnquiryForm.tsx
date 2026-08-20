import React, { useState, useEffect } from 'react';
import { Send, MessageCircle, CheckCircle, Sparkles } from 'lucide-react';

interface EnquiryFormProps {
  initialService?: string;
}

export const EnquiryForm: React.FC<EnquiryFormProps> = ({ initialService }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    weddingDate: '',
    location: '',
    functions: '',
    requirement: 'Complete Package',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) {
      setFormData(prev => ({
        ...prev,
        functions: prev.functions ? `${prev.functions}, ${initialService}` : initialService
      }));
    }
  }, [initialService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Please fill in your Name and Mobile Number.');
      return;
    }

    setSubmitted(true);
  };

  const handleWhatsAppSend = () => {
    if (!formData.name || !formData.phone) {
      alert('Please enter your Name and Mobile Number first.');
      return;
    }

    const text = `*New Wedding Enquiry for SF STUDIO*%0A` +
      `*Name:* ${formData.name}%0A` +
      `*Mobile:* ${formData.phone}%0A` +
      `*Wedding Date:* ${formData.weddingDate || 'TBD'}%0A` +
      `*Location:* ${formData.location || 'Lucknow'}%0A` +
      `*Functions:* ${formData.functions || 'Wedding / All'}%0A` +
      `*Requirement:* ${formData.requirement}%0A` +
      `*Message:* ${formData.message || 'Kindly share package details & availability.'}`;

    window.open(`https://wa.me/918853786672?text=${text}`, '_blank');
  };

  return (
    <section id="enquiry" className="py-24 bg-[#050505] border-t border-[#D4AF37]/20 relative overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-[#D4AF37]/5 blur-[160px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 border border-[#D4AF37]/30 bg-[#0A0A0A] text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>CONNECT WITH SUSHIL KUMAR</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#E5E5E5] mb-3">
            Book Your <span className="text-[#D4AF37] italic font-serif">Wedding Dates</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#A3A3A3] font-light max-w-xl mx-auto tracking-wide leading-relaxed">
            We accept a limited number of weddings per season to maintain unparalleled cinema quality. Share your event details below.
          </p>
        </div>

        {/* Form Container */}
        <div className="p-6 sm:p-10 bg-[#0D0D0D] border border-white/10 shadow-2xl">
          {submitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-14 h-14 rounded-full border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] mx-auto">
                <CheckCircle className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-2xl font-normal text-[#E5E5E5]">
                Enquiry Received Successfully
              </h3>
              <p className="text-xs sm:text-sm text-[#A3A3A3] max-w-md mx-auto font-light">
                Thank you <strong className="text-[#D4AF37] font-medium">{formData.name}</strong>. Sushil Kumar and the SF Studio team will contact you promptly.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={handleWhatsAppSend}
                  className="px-6 py-3 border border-[#D4AF37] bg-[#D4AF37] text-black text-[10px] font-bold uppercase tracking-widest hover:bg-[#e2bf4e] flex items-center space-x-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp Now</span>
                </button>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-3 border border-white/20 text-[#A3A3A3] hover:text-[#E5E5E5] hover:border-white/40 text-[10px] font-bold uppercase tracking-widest cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Row 1: Name & Mobile */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 bg-[#050505] border border-white/10 text-[#E5E5E5] placeholder-[#555] text-xs focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] mb-2">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 88537 86672"
                    className="w-full px-4 py-3 bg-[#050505] border border-white/10 text-[#E5E5E5] placeholder-[#555] text-xs focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              {/* Row 2: Wedding Date & Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] mb-2">
                    Wedding Date
                  </label>
                  <input
                    type="date"
                    value={formData.weddingDate}
                    onChange={(e) => setFormData({ ...formData, weddingDate: e.target.value })}
                    className="w-full px-4 py-3 bg-[#050505] border border-white/10 text-[#E5E5E5] text-xs focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] mb-2">
                    Wedding Location / Venue
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g., Lucknow / Destination"
                    className="w-full px-4 py-3 bg-[#050505] border border-white/10 text-[#E5E5E5] placeholder-[#555] text-xs focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              {/* Row 3: Functions */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] mb-2">
                  Functions (Select or Specify)
                </label>
                <input
                  type="text"
                  value={formData.functions}
                  onChange={(e) => setFormData({ ...formData, functions: e.target.value })}
                  placeholder="Wedding, Engagement, Reception, Haldi, Mehndi, Pre-Wedding, Birthday Party"
                  className="w-full px-4 py-3 bg-[#050505] border border-white/10 text-[#E5E5E5] placeholder-[#555] text-xs focus:outline-none focus:border-[#D4AF37]"
                />
                {/* Quick Selection Tags */}
                <div className="flex flex-wrap gap-1.5 mt-2.5">
                  {['Wedding', 'Engagement', 'Reception', 'Haldi', 'Mehndi', 'Pre-Wedding', 'Birthday Party'].map(fn => (
                    <button
                      type="button"
                      key={fn}
                      onClick={() => {
                        const current = formData.functions;
                        if (!current.includes(fn)) {
                          setFormData({
                            ...formData,
                            functions: current ? `${current}, ${fn}` : fn
                          });
                        }
                      }}
                      className="px-2.5 py-1 bg-[#111111] border border-white/10 text-[9px] uppercase tracking-wider text-[#A3A3A3] hover:text-[#D4AF37] hover:border-[#D4AF37]/50 cursor-pointer"
                    >
                      + {fn}
                    </button>
                  ))}
                </div>
              </div>

              {/* Row 4: Requirement Dropdown */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] mb-2">
                  Requirement
                </label>
                <select
                  value={formData.requirement}
                  onChange={(e) => setFormData({ ...formData, requirement: e.target.value })}
                  className="w-full px-4 py-3 bg-[#050505] border border-white/10 text-[#E5E5E5] text-xs focus:outline-none focus:border-[#D4AF37]"
                >
                  <option value="Complete Package">Complete Package (Photo + Cinematic Film + Drone + Albums)</option>
                  <option value="Photo + Video Both">Photo + Video Both</option>
                  <option value="Candid Photography Only">Candid Photography Only</option>
                  <option value="Cinematic Film Only">Cinematic Film Only</option>
                </select>
              </div>

              {/* Row 5: Message / Details */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] mb-2">
                  Message / Details
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share any special vision, number of guests, or specific requests..."
                  className="w-full px-4 py-3 bg-[#050505] border border-white/10 text-[#E5E5E5] placeholder-[#555] text-xs focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              {/* Submit Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-4">
                <button
                  type="submit"
                  className="flex-1 py-3.5 bg-[#D4AF37] text-black text-[10px] font-bold uppercase tracking-widest hover:bg-[#e2bf4e] transition-all flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Booking Enquiry</span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppSend}
                  className="px-6 py-3.5 border border-[#D4AF37] text-[#D4AF37] text-[10px] font-bold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-black transition-all flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Instant WhatsApp Enquiry</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
