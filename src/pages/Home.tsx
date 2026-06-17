import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShieldCheck, Heart, Sparkles, Award, ShoppingBag, ArrowRight, Star, Clock, CheckCircle } from 'lucide-react';
import QRCodeSection from '../components/QRCodeSection';
import FallbackImage from '../components/FallbackImage';
import coupleImage from '../../img/pic1.jpg';
import storybookImage from '../../img/pic2.jpg';
import cameraImage from '../../img/pic3.jpg';

export default function Home() {
  const whyChooseUsData = [
    {
      icon: Award,
      title: 'Premium Print Quality',
      description: 'Printed on rich, heavyweight high-gloss paper with advanced direct-ink technologies.'
    },
    {
      icon: Sparkles,
      title: 'Iconic Borders',
      description: 'Classic off-white borders, lovely pastel selections, elegant slate textures, and bespoke hand-lettered custom subtitles.'
    },
    {
      icon: Heart,
      title: 'Affordable Pricing',
      description: 'Premium memories shouldn’t break the bank. Pricing starts from just ₹25 per individual print.'
    },
    {
      icon: Clock,
      title: 'Fast Delivery',
      description: 'A dedicated express shipping channel that delivers your ready-to-enjoy customized Polaroids with priority packaging.'
    },
    {
      icon: ShieldCheck,
      title: 'Personalized Service',
      description: 'Handcrafted items custom-fit to birthdays, couple memories, and milestone announcements.'
    },
    {
      icon: CheckCircle,
      title: 'Customer Satisfaction',
      description: 'Your smiles are our business metrics. We work closely on WhatsApp to guarantee impeccable results.'
    }
  ];

  const featuredProducts = [
    {
      title: 'Polaroid Prints',
      tagline: 'Timeless retro-classic style prints',
      image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=600',
      link: '/gallery?category=polaroid'
    },
    {
      title: 'Mini Polaroids',
      tagline: 'Pocket-sized charm for phone cases & wallets',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=600',
      link: '/gallery?category=mini-polaroid'
    },
    {
      title: 'Custom Borders',
      tagline: 'Handwritten notes, custom slate margins & font text',
      image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=600',
      link: '/gallery?category=custom-frame'
    }
  ];

  return (
    <div className="bg-transparent relative">
      {/* Hero Section */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden px-4 sm:px-8 lg:px-12 py-12 md:py-24">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
          
          {/* Hero Text Details */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-6">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3 text-[#D4AF37] font-sans text-xs uppercase font-black tracking-[0.3em]"
            >
              <span className="w-10 h-[1.5px] bg-[#D4AF37]" />
              Artisanal Polaroid Prints
            </motion.div>
 
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-black tracking-tight leading-[1.08] text-[#1A1A1A]"
            >
              Breathe Life Into <br />
              <span className="italic font-light text-[#D4AF37] relative inline-block">
                Digital Snaps
                <span className="absolute bottom-2 left-0 w-full h-[6px] bg-[#D4AF37]/10 -z-10" />
              </span> <br />
              With EverFrame.
            </motion.h1>
 
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-base sm:text-lg text-[#1A1A1A]/70 max-w-lg leading-relaxed font-sans italic font-light"
            >
              "We take a moment that's gone forever, and make it impossible to reproduce." — Karl Lagerfeld
            </motion.p>
 
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <Link
                to="/order"
                className="px-8 py-4 bg-[#1A1A1A] text-white hover:bg-[#D4AF37] hover:text-black font-sans text-xs font-black uppercase tracking-[0.2em] rounded-full transition-all duration-300 shadow-xl shadow-black/10 hover:shadow-[#D4AF37]/20 hover:scale-[1.02] active:scale-[0.98] text-center"
                id="hero-order-btn"
              >
                Configure Polaroids
              </Link>
              <Link
                to="/gallery"
                className="px-8 py-4 bg-white/40 backdrop-blur-md border border-white/60 text-[#1A1A1A] hover:bg-white hover:border-[#D4AF37] font-sans text-xs font-black uppercase tracking-[0.2em] rounded-full transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] text-center"
                id="hero-gallery-btn"
              >
                Browse Gallery
              </Link>
            </motion.div>
          </div>
 
          {/* Visual Polaroid Showcase Section */}
          <div className="lg:col-span-5 relative h-[450px] sm:h-[500px] w-full mt-10 lg:mt-0 select-none">
            <div className="absolute inset-0 flex items-center justify-center">
                         {/* Soft Gold Accent Frame (Z-0) - Classic Oak Matting style */}
              <motion.div
                initial={{ opacity: 0, rotate: -22, scale: 0.8 }}
                animate={{ opacity: 1, rotate: -14, scale: 1 }}
                transition={{ duration: 1, delay: 0.2, type: 'spring' }}
                className="absolute left-[3%] bottom-[6%] w-[190px] h-[230px] sm:w-[210px] sm:h-[260px] bg-white p-3.5 rounded-sm shadow-[10px_20px_40px_rgba(0,0,0,0.06)] border border-neutral-100 z-0 hover:z-30 hover:scale-105 hover:rotate-[-6deg] transition-all duration-500"
              >
                <div className="w-full h-[76%] bg-neutral-50 overflow-hidden border border-neutral-200/40 relative">
                  <FallbackImage
                    src={storybookImage}
                    alt="Storybook friends illustration"
                    className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity"
                  />
                  <div className="absolute inset-0 border border-white/60 pointer-events-none" />
                </div>
                <div className="mt-2.5 text-center font-serif text-[10px] tracking-wide text-[#C5A880] italic">Cute Storybook Keepsake</div>
              </motion.div>

              {/* Main Large Frame with Exquisite Museum Passepartout Style double border (Z-10) */}
              <motion.div
                initial={{ opacity: 0, rotate: 12, scale: 0.8 }}
                animate={{ opacity: 1, rotate: -3, scale: 1 }}
                transition={{ duration: 1.1, delay: 0.4, type: 'spring' }}
                className="absolute left-[18%] sm:left-[22%] top-[5%] w-[260px] h-[330px] sm:w-[290px] sm:h-[370px] bg-[#FAF8F5] p-5 rounded-sm shadow-[15px_30px_60px_rgba(26,26,26,0.12)] border border-[#FAF8F5] z-10 hover:z-30 hover:scale-105 hover:rotate-[2deg] transition-all duration-500"
              >
                {/* Secondary inner framing line */}
                <div className="w-full h-[80%] bg-neutral-100 flex items-center justify-center overflow-hidden border border-[#D4AF37]/35 relative p-1.5">
                  <div className="w-full h-full overflow-hidden relative">
                    <FallbackImage
                      src={coupleImage}
                      alt="Cute couple illustration"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
                  </div>
                </div>
                <div className="mt-3.5 text-center font-serif text-[#1A1A1A] text-xs font-bold tracking-wider">Sweet Couple Keepsake</div>
              </motion.div>
 
              {/* Pocket Mini-Polaroid Stash with Authentic Polaroid Margin Spacer (Z-20) */}
              <motion.div
                initial={{ opacity: 0, rotate: -10, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 9, scale: 1 }}
                transition={{ duration: 1.1, delay: 0.6, type: 'spring' }}
                className="absolute right-[4%] sm:right-[8%] top-[38%] w-[135px] h-[175px] sm:w-[150px] sm:h-[195px] bg-white p-2.5 rounded-sm shadow-[12px_25px_45px_rgba(0,0,0,0.08)] border border-neutral-100 z-20 hover:z-30 hover:scale-110 hover:rotate-[1deg] transition-all duration-500"
              >
                <div className="w-full h-[75%] overflow-hidden border border-neutral-200/50">
                  <FallbackImage
                    src={cameraImage}
                    alt="Vintage Camera Polaroid"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-2.5 text-center text-[9px] font-mono tracking-widest text-[#D4AF37] font-semibold">CRAFTED #08</div>
              </motion.div>
            </div>
          </div>
 
        </div>
      </section>

      {/* Brief elegant introduction / About Preview */}
      <section className="py-24 bg-white/20 backdrop-blur-md border-y border-white/40" id="about-preview-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6 text-left"
            >
              <div className="inline-flex items-center gap-3 text-[#D4AF37] font-sans text-xs uppercase font-black tracking-[0.3em]">
                <span className="w-10 h-[1.5px] bg-[#D4AF37]" />
                Who We Are
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#1A1A1A] tracking-tight font-black leading-tight">
                Crafting tactile relics out of digital memories
              </h2>
              <div className="w-20 h-0.5 bg-[#D4AF37]" />
              <p className="text-[#1A1A1A]/80 font-sans leading-relaxed text-base md:text-lg italic font-light">
                "A photograph is the pause button of life. Keep your favorite moments alive with tactile prints."
              </p>
              <div className="pt-4">
                <Link
                  to="/about"
                  className="inline-flex items-center space-x-3 font-sans font-black text-xs tracking-[0.2em] uppercase text-[#1A1A1A] hover:text-[#D4AF37] transition-colors group"
                  id="about-redirect-link"
                >
                  <span>Our Heritage & Process</span>
                  <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1.5 transition-transform" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative aspect-square md:aspect-[4/3] rounded-sm overflow-hidden shadow-2xl p-4 sm:p-5 bg-[#FAF8F5] border border-neutral-200/80 group"
            >
              <div className="w-full h-full overflow-hidden relative border border-neutral-300/60 p-1 bg-white">
                <FallbackImage
                  src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800"
                  alt="Developing beautiful Polaroids in the studio"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#D4AF37]/5 mix-blend-color opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="absolute bottom-8 left-8 bg-black/90 backdrop-blur-md text-[#FDFBF7] px-6 py-4 rounded-sm border border-white/10 shadow-xl">
                <span className="block text-2xl font-black font-mono text-[#D4AF37]">100%</span>
                <span className="text-[9px] uppercase tracking-[0.2em] text-[#C5A880] font-black block mt-0.5">Artisanal Quality</span>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Featured Products Showcase */}
      <section className="py-24 bg-transparent" id="featured-products-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-4 mb-20">
            <span className="text-[#D4AF37] font-sans text-xs uppercase font-black tracking-[0.3em] block">
              Signature Portfolios
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-[#1A1A1A] tracking-tight font-black">
              Preserved in Style, Printed to Last
            </h2>
            <div className="w-20 h-0.5 bg-[#D4AF37] mx-auto" />
            <p className="text-[#1A1A1A]/70 md:text-lg max-w-xl mx-auto font-sans italic font-light">
              "Hold your memories in your hands, not just on your screens."
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((prod, index) => (
              <motion.div
                key={prod.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white/40 backdrop-blur-[12px] border border-white/50 rounded-sm overflow-hidden shadow-xl hover:shadow-2xl hover:border-[#D4AF37]/50 transition-all duration-300 flex flex-col group"
              >
                {/* Premium Inner Matte Border Frame */}
                <div className="p-4 bg-white/60 border-b border-neutral-100">
                  <div className="aspect-[4/3] overflow-hidden rounded-lg bg-neutral-100 border border-neutral-200/50 p-1 relative">
                    <FallbackImage
                      src={prod.image}
                      alt={prod.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                    />
                    <div className="absolute inset-0 outline outline-1 outline-white/80 outline-offset-[-6px] pointer-events-none" />
                  </div>
                </div>
                
                <div className="p-6 flex-grow flex flex-col justify-between space-y-5">
                  <div className="space-y-2 text-left">
                    <h3 className="font-sans font-black text-lg text-[#1A1A1A] group-hover:text-[#D4AF37] transition-colors">
                      {prod.title}
                    </h3>
                    <p className="text-[#1A1A1A]/60 text-xs font-sans leading-relaxed">
                      {prod.tagline}
                    </p>
                  </div>
                  <Link
                    to={prod.link}
                    className="inline-flex items-center space-x-2 text-[10px] uppercase font-black tracking-[0.2em] text-[#D4AF37] hover:text-black transition-colors"
                  >
                    <span>Inspect collection</span>
                    <ArrowRight className="h-3.5 w-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white/20 backdrop-blur-md border-y border-white/40 text-[#1A1A1A]" id="why-choose-us-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-4 mb-20">
            <span className="text-[#D4AF37] font-sans text-xs uppercase font-black tracking-[0.3em] block">
              Exceptional Standards
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-[#1A1A1A] tracking-tight font-black">
              Why Photography Enthusiasts Choose Us
            </h2>
            <div className="w-20 h-0.5 bg-[#D4AF37] mx-auto" />
            <p className="text-[#1A1A1A]/70 md:text-lg max-w-xl mx-auto font-sans italic font-light">
              "Quality is not an act, it is a habit."
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {whyChooseUsData.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white/40 backdrop-blur-[12px] border border-white/50 hover:border-[#D4AF37]/50 p-8 rounded-sm transition-all duration-300 flex flex-col space-y-4 shadow-xl hover:shadow-2xl group hover:scale-[1.01]"
              >
                <div className="w-12 h-12 bg-white border border-neutral-200/70 text-[#D4AF37] flex items-center justify-center rounded-xl shadow-sm transition-transform group-hover:scale-105 duration-300">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="font-sans font-black text-base text-[#1A1A1A]">
                  {item.title}
                </h3>
                <p className="text-[#1A1A1A]/70 text-xs sm:text-sm font-sans leading-relaxed text-left">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Dynamic QR Code Section */}
      <QRCodeSection />
    </div>
  );
}
