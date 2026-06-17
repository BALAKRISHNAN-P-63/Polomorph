import { motion } from 'motion/react';
import { Camera, Instagram, Phone, Compass, MessageSquare, Clock, ShieldCheck } from 'lucide-react';

export default function Contact() {
  const handleWhatsAppRedirect = () => {
    window.open('https://wa.me/919345331683', '_blank');
  };

  const handleInstagramRedirect = () => {
    window.open('https://instagram.com/balasky63', '_blank');
  };

  return (
    <div className="bg-transparent min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-20">
          <span className="text-xs uppercase font-black tracking-[0.3em] text-[#D4AF37] block">
            Connect with us
          </span>
          <h1 className="text-3xl md:text-5xl font-serif text-[#1A1A1A] font-black tracking-tight">
            Get in Touch
          </h1>
          <div className="w-20 h-0.5 bg-[#D4AF37] mx-auto" />
          <p className="text-[#1A1A1A]/70 max-w-xl mx-auto leading-relaxed text-sm md:text-base font-sans italic font-light">
            "Connect with us. Let's make your digital memories permanent."
          </p>
        </div>

        {/* Contact Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto items-stretch">
          
          {/* Card Left: Elegant Studio Channels - Matte Light Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/40 backdrop-blur-[12px] border border-white/50 rounded-sm p-8 sm:p-10 shadow-xl flex flex-col justify-between space-y-12 text-left"
          >
            <div className="space-y-6">
              <h2 className="text-2xl font-serif text-[#1A1A1A] tracking-tight font-black leading-tight">
                Studio Channels
              </h2>
              <div className="w-12 h-0.5 bg-[#D4AF37]" />
              <p className="text-[#1A1A1A]/70 font-sans text-xs md:text-sm leading-relaxed italic font-light">
                "Every memory has a voice. We are here to listen and create."
              </p>

              {/* Direct Grid details */}
              <div className="space-y-6 pt-4">
                {/* Phone detail row */}
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-neutral-950 text-[#D4AF37] rounded-full flex items-center justify-center shadow-lg">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase font-black tracking-[0.18em] text-neutral-400">WhatsApp & Desk</span>
                    <a href="tel:+919345331683" className="font-sans font-black text-[#1A1A1A] text-sm hover:text-[#D4AF37] transition-colors">
                      +91 93453 31683
                    </a>
                  </div>
                </div>

                {/* Instagram details row */}
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-neutral-950 text-[#D4AF37] rounded-full flex items-center justify-center shadow-lg">
                    <Instagram className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase font-black tracking-[0.18em] text-neutral-400">Official Handle</span>
                    <a href="https://instagram.com/balasky63" target="_blank" rel="noopener noreferrer" className="font-sans font-black text-[#1A1A1A] text-sm hover:text-[#D4AF37] transition-colors">
                      @balasky63
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Connect CTA Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={handleWhatsAppRedirect}
                className="w-full py-4 bg-[#25D366] text-white hover:bg-[#128C7E] font-sans text-xs font-black uppercase tracking-[0.2em] rounded-full flex items-center justify-center space-x-2.5 transition-all duration-300 shadow-xl hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                id="contact-whatsapp-btn"
              >
                <MessageSquare className="h-4.5 w-4.5" />
                <span>Chat on WhatsApp</span>
              </button>

              <button
                onClick={handleInstagramRedirect}
                className="w-full py-4 bg-neutral-950 text-white hover:bg-[#D4AF37] hover:text-black font-sans text-xs font-black uppercase tracking-[0.2em] rounded-full flex items-center justify-center space-x-2.5 transition-all duration-300 shadow-xl hover:scale-[1.02] active:scale-[0.98] cursor-pointer border border-white/5"
                id="contact-instagram-btn"
              >
                <Instagram className="h-4.5 w-4.5" />
                <span>Follow Desk</span>
              </button>
            </div>
          </motion.div>

          {/* Card Right: Studio Info details & working hours - Matte Dark Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/40 backdrop-blur-[12px] border border-white/50 text-neutral-900 rounded-sm p-8 sm:p-10 shadow-xl flex flex-col justify-between text-left relative"
          >
            {/* Fine gold hair block */}
            <div className="absolute top-0 right-0 w-[5px] h-full bg-[#D4AF37]" />

            <div className="space-y-8">
              <div className="flex items-center space-x-3.5">
                <div className="w-12 h-12 bg-white/60 border border-neutral-200 text-[#D4AF37] rounded-sm flex items-center justify-center shadow-inner">
                  <Camera className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-sm font-black tracking-[0.2em] uppercase text-neutral-900">EverFrame Studio</span>
                  <span className="block text-[8px] text-neutral-400 uppercase tracking-[0.2em] font-black">Keepsake Framing Desk</span>
                </div>
              </div>

              <div className="w-16 h-[1.5px] bg-[#D4AF37]" />

              <div className="space-y-6">
                <h3 className="font-serif italic text-lg text-neutral-900 font-light">
                  Studio Operations
                </h3>
                
                <div className="space-y-6 text-xs text-neutral-650 font-sans">
                  
                  {/* Operation row 1 */}
                  <div className="flex items-start space-x-3">
                    <Clock className="h-4.5 w-4.5 text-[#D4AF37] shrink-0 mt-0.5" />
                    <div>
                      <span className="block font-black text-neutral-900 uppercase tracking-[0.16em] text-[9.5px]">Artisan Desk Hours</span>
                      <p className="mt-1 font-light text-neutral-600">Monday – Saturday: 10:00 AM – 08:00 PM IST</p>
                      <p className="text-neutral-455 mt-1 italic">Order configurations compiled outside active desk sessions will be dispatched early next operations morning.</p>
                    </div>
                  </div>

                  {/* Operation row 2 */}
                  <div className="flex items-start space-x-3">
                    <Compass className="h-4.5 w-4.5 text-[#D4AF37] shrink-0 mt-0.5" />
                    <div>
                      <span className="block font-black text-neutral-900 uppercase tracking-[0.16em] text-[9.5px]">Distribution Secured Channel</span>
                      <p className="mt-1 font-light font-sans text-neutral-600">India-wide Priority Postal Coverage.</p>
                      <p className="text-neutral-500 mt-1">Wrapped with layered thermal padding & hardened wood panels to negate transit stress or edge warp.</p>
                    </div>
                  </div>

                  {/* Operation row 3 */}
                  <div className="flex items-start space-x-3">
                    <ShieldCheck className="h-4.5 w-4.5 text-[#D4AF37] shrink-0 mt-0.5" />
                    <div>
                      <span className="block font-black text-neutral-900 uppercase tracking-[0.16em] text-[9.5px]">Visual Integrity Guarantee</span>
                      <p className="mt-1 font-light text-neutral-600">Each upload gets inspected for aspect-ratio matching and optical noise levels. Real creators, never auto-crops.</p>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            <div className="text-[9px] text-neutral-400 border-t border-neutral-200/80 pt-6 tracking-[0.18em] uppercase font-black font-sans">
              EverFrame Studio • Bengaluru • Turning snapshots into physical art.
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
