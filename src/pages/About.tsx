import { motion } from 'motion/react';
import { Sparkles, Heart, Award, ShieldAlert, BookOpen, Smile } from 'lucide-react';
import { Link } from 'react-router-dom';
import FallbackImage from '../components/FallbackImage';

export default function About() {
  const values = [
    {
      icon: Award,
      title: 'Artisanal Standards',
      description: 'We do not run mass-production machines. Each print is custom color-warmth matched and hand-packed with protective matte sleeves.'
    },
    {
      icon: Sparkles,
      title: 'Preservation Mindset',
      description: 'Your favorite screenshots, birthday moments, and sunset couple memories deserve to outlive temporary phone storage caches.'
    },
    {
      icon: Smile,
      title: 'Connected Community',
      description: 'We keep our interactions transparent. All planning is coordinate-mapped directly on WhatsApp so you are involved.'
    }
  ];

  return (
    <div className="bg-transparent">
      {/* Editorial Header */}
      <section className="bg-neutral-900/95 backdrop-blur-md text-white py-28 text-center px-4 relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 opacity-15">
          <FallbackImage
            src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1500"
            alt="Photography gear"
            className="w-full h-full object-cover scale-102 filter grayscale"
          />
          <div className="absolute inset-0 bg-neutral-950/40" />
        </div>
        <div className="max-w-4xl mx-auto space-y-6 relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[10px] sm:text-xs uppercase font-black tracking-[0.3em] text-[#D4AF37]"
          >
            The Story Behind the Brand
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-serif font-black tracking-tight leading-tight"
          >
            Our Heritage & Artisanal Standard
          </motion.h1>
          <div className="w-20 h-0.5 bg-[#D4AF37] mx-auto my-4" />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-neutral-300 font-serif text-sm md:text-lg max-w-xl mx-auto italic font-light tracking-wide"
          >
            "Plucking fleeting files from high-density digital caches and giving them tactile weight."
          </motion.p>
        </div>
      </section>

      {/* Main Narrative */}
      <section className="py-24 bg-transparent">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-7 space-y-6 text-left"
            >
              <div className="inline-flex items-center gap-3 text-[#D4AF37] font-sans text-xs uppercase font-black tracking-[0.25em]">
                <span className="w-8 h-[1.5px] bg-[#D4AF37]" />
                Creative Heritage
              </div>
              <h2 className="text-3xl md:text-4xl font-serif text-[#1A1A1A] tracking-tight font-black leading-tight">
                Our Creative Philosophy
              </h2>
              <div className="w-16 h-0.5 bg-[#D4AF37]" />
              <p className="text-[#1A1A1A]/85 font-sans leading-relaxed text-base md:text-lg italic font-light">
                "We do not remember days, we remember moments." — Cesare Pavese
              </p>
            </motion.div>
 
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="md:col-span-5 rounded-sm overflow-hidden p-4 sm:p-5 bg-white border border-neutral-200/80 shadow-xl relative aspect-square group"
            >
              <div className="w-full h-full overflow-hidden border border-neutral-300 relative p-1 bg-white">
                <FallbackImage
                  src="https://images.unsplash.com/photo-1621243804936-775306a8f2e3?auto=format&fit=crop&q=80&w=600"
                  alt="Custom polaroid on table easel"
                  className="w-full h-full object-cover grayscale opacity-95 group-hover:scale-105 duration-700 transition-transform"
                />
              </div>
            </motion.div>
          </div>

          {/* Core Values / Pillar Blocks */}
          <div className="pt-20 border-t border-white/50">
            <div className="text-center space-y-3 mb-16">
              <span className="text-xs uppercase font-black tracking-[0.25em] text-[#D4AF37] block">
                Value Pillars
              </span>
              <h3 className="text-2xl sm:text-4xl font-serif text-[#1A1A1A] font-black tracking-tight">
                What Guides EverFrame Studio
              </h3>
              <div className="w-16 h-0.5 bg-[#D4AF37] mx-auto mt-2" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((v, index) => (
                <div
                  key={v.title}
                  className="bg-white/40 backdrop-blur-[12px] border border-white/50 rounded-sm p-8 space-y-4 shadow-xl hover:shadow-2xl hover:border-[#D4AF37]/50 hover:scale-[1.01] transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-[#1A1A1A] text-[#D4AF37] rounded-xl flex items-center justify-center shadow-lg shadow-black/10 transition-transform group-hover:scale-110 duration-300">
                    <v.icon className="h-5 w-5" />
                  </div>
                  <h4 className="font-sans font-black text-lg text-[#1A1A1A] text-left">
                    {v.title}
                  </h4>
                  <p className="text-[#1A1A1A]/70 text-xs sm:text-sm font-sans leading-relaxed text-left">
                    {v.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Artistic Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-neutral-900/95 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-16 text-center text-white space-y-6 relative overflow-hidden shadow-2xl"
          >
            <div className="absolute inset-0 bg-cover bg-center opacity-10 filter grayscale" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=800')" }} />
            <div className="relative z-10 space-y-4 max-w-2xl mx-auto">
              <h3 className="text-2xl md:text-3xl font-serif font-black text-white tracking-wide">
                Ready to Print Your Next Favorite Memory?
              </h3>
              <p className="text-neutral-400 font-sans text-xs md:text-sm max-w-xl mx-auto leading-relaxed italic font-light">
                "A picture is a secret about a secret, the more it tells you the less you know."
              </p>
              <div className="pt-6 flex flex-col sm:flex-row justify-center gap-4">
                <Link
                  to="/order"
                  className="px-8 py-4 bg-[#D4AF37] text-white hover:bg-white hover:text-black font-sans text-xs font-black uppercase tracking-[0.2em] rounded-full transition-all hover:scale-105 shadow-xl shadow-[#D4AF37]/20 duration-300"
                >
                  Start Your Order Form
                </Link>
                <Link
                  to="/gallery"
                  className="px-8 py-4 bg-transparent border border-white/20 hover:border-white text-white font-sans text-xs font-black uppercase tracking-[0.2em] rounded-full transition-all hover:bg-white/10 duration-300"
                >
                  Browse Photo Gallery
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
