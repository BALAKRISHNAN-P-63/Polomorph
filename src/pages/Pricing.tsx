import { motion } from 'motion/react';
import { PRICING_PACKAGES, FAQS } from '../data';
import { Link } from 'react-router-dom';
import { Check, HelpCircle, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function Pricing() {
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <div className="bg-transparent min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="text-center space-y-4 mb-20">
          <span className="text-xs uppercase font-black tracking-[0.3em] text-[#D4AF37] block">
            Simple transparent pricing
          </span>
          <h1 className="text-3xl md:text-5xl font-serif text-[#1A1A1A] font-black tracking-tight">
            Keep Your Memories Close
          </h1>
          <div className="w-20 h-0.5 bg-[#D4AF37] mx-auto" />
          <p className="text-[#1A1A1A]/75 max-w-xl mx-auto leading-relaxed text-sm md:text-base font-sans italic font-light">
            "Price is what you pay. Value is what you keep."
          </p>
        </div>

        {/* Large Highlight Promo Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-20 bg-white/40 backdrop-blur-[12px] text-neutral-950 rounded-sm p-8 md:p-14 shadow-2xl relative overflow-hidden border border-white/50 text-left md:text-center"
          id="pricing-promo-banner"
        >
          {/* Subtle gold ribbon decoration */}
          <div className="absolute top-0 right-0 w-[6px] h-full bg-[#D4AF37]" />
          <div className="absolute top-0 left-0 w-[6px] h-full bg-[#D4AF37]" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="inline-block bg-[#D4AF37] text-neutral-950 px-4 py-1 rounded-full text-[9px] uppercase font-sans font-black tracking-[0.25em] animate-pulse">
              Limited-Time Artisan Offer
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-[#1A1A1A] leading-tight font-black tracking-tight">
              Special: 10 Keepsake Prints for ₹200 Flat
            </h2>
            <div className="w-16 h-0.5 bg-[#D4AF37] md:mx-auto" />
            <p className="text-neutral-600 font-sans text-xs md:text-sm leading-relaxed max-w-xl mx-auto italic font-light">
              "Ten moments, one keepsake box, infinite smiles."
            </p>
            <div className="pt-4">
              <Link
                to="/order?quantity=10"
                className="inline-block px-8 py-4 bg-[#1A1A1A] text-white font-sans text-xs font-black uppercase tracking-[0.22em] rounded-full transition-all duration-300 hover:bg-[#D4AF37] hover:text-black hover:scale-105 shadow-xl"
                id="promo-order-now-btn"
              >
                Claim This Handcrafted Special
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Package Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24" id="pricing-comparison-grid">
          {PRICING_PACKAGES.map((pkg) => {
            const isSpecial = pkg.price === '₹200';
            return (
              <motion.div
                key={pkg.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`bg-white/40 backdrop-blur-[12px] rounded-sm p-8 flex flex-col justify-between border relative transition-all duration-300 text-left ${
                  pkg.isPopular
                    ? 'border-[#D4AF37] shadow-xl scale-[1.03] bg-amber-50/20'
                    : 'border-white/50 shadow-lg hover:shadow-xl'
                }`}
              >
                {pkg.isPopular && (
                  <div className="absolute top-0 right-1/2 translate-x-1/2 translate-y-[-50%] bg-[#D4AF37] text-neutral-950 font-sans text-[9px] uppercase font-black tracking-[0.2em] px-4 py-1.5 rounded-full shadow-md whitespace-nowrap">
                    {pkg.offerBadge || '🔥 MOST POPULAR'}
                  </div>
                )}

                <div className="space-y-6">
                  {/* Package Head */}
                  <div className="space-y-2 text-center pb-6 border-b border-neutral-200">
                    <h3 className="font-serif italic text-xl text-[#1A1A1A] font-light">
                      {pkg.title}
                    </h3>
                    <p className="text-[#1A1A1A]/60 text-xs font-sans max-w-xs mx-auto italic">
                      {pkg.description}
                    </p>
                    <div className="pt-4 flex items-baseline justify-center">
                      <span className="font-sans font-black text-4xl text-[#1A1A1A]">
                        {pkg.price}
                      </span>
                      {pkg.price === '₹25' && (
                        <span className="text-[#1A1A1A]/60 text-[10px] font-sans font-black uppercase tracking-wider ml-1">
                          / photo
                        </span>
                      )}
                      {pkg.price === '₹200' && (
                        <span className="text-[#1A1A1A]/60 text-[10px] font-sans font-black uppercase tracking-wider ml-1">
                          flat bundle
                        </span>
                      )}
                    </div>
                  </div>

                  {/* List of Features */}
                  <div className="space-y-4">
                    <span className="text-[9px] uppercase font-black tracking-[0.18em] text-[#C5A880] block">Included Perks</span>
                    <ul className="space-y-3 font-sans text-xs text-[#1A1A1A]/70">
                      {pkg.features.map((feature) => (
                        <li key={feature} className="flex items-start space-x-2.5">
                          <Check className="h-4 w-4 text-[#D4AF37] shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Call to action */}
                <div className="pt-8">
                  <Link
                    to={`/order?quantity=${isSpecial ? '10' : '5'}`}
                    className={`w-full py-4 text-center rounded-full font-sans text-xs font-black uppercase tracking-[0.22em] transition-all duration-300 block hover:scale-[1.02] active:scale-[0.98] ${
                      pkg.isPopular
                        ? 'bg-[#1A1A1A] text-white hover:bg-[#D4AF37] hover:text-black shadow-lg'
                        : 'bg-white border border-neutral-300 text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white hover:border-[#1A1A1A]'
                    }`}
                  >
                    Select Plan
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* FAQs Accordion on Pricing Page for high conversion */}
        <section className="bg-white/40 backdrop-blur-[12px] border border-white/50 rounded-sm p-6 sm:p-12 shadow-xl">
          <div className="text-center space-y-4 mb-12">
            <span className="text-xs uppercase font-black tracking-[0.25em] text-[#D4AF37] block">
              FAQ Desk
            </span>
            <h2 className="text-2xl md:text-3xl font-serif text-[#1A1A1A] tracking-tight font-black">
              Frequently Asked Questions
            </h2>
            <div className="w-16 h-0.5 bg-[#D4AF37] mx-auto" />
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {FAQS.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className="border-b border-neutral-200 last:border-0 pb-4 last:pb-0"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full flex items-center justify-between text-left py-4 font-sans font-black text-sm text-[#1A1A1A] hover:text-[#D4AF37] transition-colors focus:outline-none"
                    id={`faq-btn-${faq.id}`}
                  >
                    <span className="pr-4 tracking-tight">{faq.question}</span>
                    <ChevronDown className={`h-4.5 w-4.5 shrink-0 text-[#C5A880] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <motion.div
                    initial={false}
                    animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <p className="text-[#1A1A1A]/70 font-sans text-xs md:text-sm leading-relaxed pt-1 pb-4 pl-0 pr-6 text-left">
                      {faq.answer}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </section>

      </div>
    </div>
  );
}
