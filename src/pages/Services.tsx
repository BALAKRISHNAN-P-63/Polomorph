import { motion } from 'motion/react';
import { SERVICES } from '../data';
import { Link } from 'react-router-dom';
import FallbackImage from '../components/FallbackImage';
import { ShoppingBag, Star, HelpCircle } from 'lucide-react';

export default function Services() {
  return (
    <div className="bg-transparent min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Head */}
        <div className="text-center space-y-4 mb-20">
          <span className="text-xs uppercase font-black tracking-[0.3em] text-[#D4AF37] block">
            Professional Offerings
          </span>
          <h1 className="text-3xl md:text-5xl font-serif text-[#1A1A1A] font-black tracking-tight">
            Our Premium Services
          </h1>
          <div className="w-20 h-0.5 bg-[#D4AF37] mx-auto" />
          <p className="text-[#1A1A1A]/70 max-w-xl mx-auto leading-relaxed text-sm md:text-base font-sans italic font-light">
            "To capture a moment is to keep a memory alive forever."
          </p>
        </div>

        {/* Services Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10" id="services-grid">
          {SERVICES.map((srv, index) => (
            <motion.div
              key={srv.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white/40 backdrop-blur-[12px] border border-white/50 p-4 rounded-sm shadow-xl hover:shadow-2xl hover:border-[#D4AF37]/50 transition-all duration-300 flex flex-col group relative"
            >
              {/* Image Frame - matted picture box */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100 border border-neutral-300 p-1.5 rounded-sm">
                <div className="w-full h-full overflow-hidden relative">
                  <FallbackImage
                    src={srv.image}
                    alt={srv.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 outline outline-1 outline-neutral-300/80 outline-offset-[-10px] pointer-events-none" />
                </div>
                <div className="absolute top-4 left-4 bg-neutral-900/90 backdrop-blur-md text-[#D4AF37] px-3 py-1 text-[9px] uppercase tracking-[0.18em] font-black rounded-sm border border-white/10">
                  {srv.category}
                </div>
              </div>

              {/* Service Details info */}
              <div className="pt-6 px-2 flex-grow flex flex-col justify-between space-y-6 text-left">
                <div className="space-y-3">
                  <h3 className="font-sans font-black text-lg text-[#1A1A1A] group-hover:text-[#D4AF37] transition-colors leading-tight">
                    {srv.title}
                  </h3>
                  <div className="w-10 h-[1.5px] bg-neutral-200 group-hover:bg-[#D4AF37] transition-colors" />
                  <p className="text-[#1A1A1A]/70 text-xs md:text-sm leading-relaxed font-sans">
                    {srv.description}
                  </p>
                </div>

                {/* Pricing / Booking button */}
                <div className="pt-5 border-t border-neutral-100 flex items-center justify-between">
                  <div>
                    <span className="block text-[8px] uppercase tracking-[0.2em] text-[#C5A880] font-black">Pricing Guide:</span>
                    <span className="font-sans font-black text-sm text-[#1A1A1A] block mt-0.5" id={`service-price-${srv.id}`}>
                      {srv.priceTag}
                    </span>
                  </div>
                  <Link
                    to={`/order?product=${encodeURIComponent(srv.title)}`}
                    className="w-10 h-10 bg-[#1A1A1A] text-white hover:bg-[#D4AF37] hover:text-black rounded-full transition-all duration-300 flex items-center justify-center shadow-md hover:scale-115"
                    id={`order-service-btn-${srv.id}`}
                    aria-label={`Order ${srv.title}`}
                  >
                    <ShoppingBag className="h-4.5 w-4.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Informative Quality Promise Box */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 bg-white/40 backdrop-blur-[12px] text-[#1A1A1A] rounded-sm p-8 md:p-12 relative overflow-hidden shadow-2xl border border-white/50 text-left"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-bl-full pointer-events-none" />
          <div className="max-w-3xl space-y-6">
            <span className="inline-flex items-center space-x-2.5 uppercase font-black text-xs tracking-[0.2em] text-[#D4AF37]">
              <Star className="h-4.5 w-4.5 fill-current" />
              <span>Studio Quality Guarantee</span>
            </span>
            <h3 className="text-xl md:text-3xl font-serif text-[#1A1A1A] leading-tight font-black">
              Each Polaroid Calibrated Individually
            </h3>
            <div className="w-16 h-0.5 bg-[#D4AF37]" />
            <p className="text-neutral-600 font-sans text-xs md:text-sm leading-relaxed italic font-light">
              "Details matter. We craft each print with love, care, and precision."
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-[10px] font-mono text-[#C5A880] tracking-wider uppercase font-black">
              <span>✓ Moisture Protective Sealing</span>
              <span>• Customized Border Accents</span>
              <span>✓ Color Heat-Bond Correction</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
