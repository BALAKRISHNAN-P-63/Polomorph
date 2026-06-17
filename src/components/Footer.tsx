import { Link } from 'react-router-dom';
import { Camera, Instagram, Send, Star } from 'lucide-react';

export default function Footer() {
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Services', path: '/services' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Order Now', path: '/order' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="bg-white/20 backdrop-blur-xl border-t border-white/30 text-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center space-x-3" id="footer-brand">
              <div className="w-8 h-8 border-2 border-[#D4AF37] flex items-center justify-center">
                <div className="w-4 h-4 bg-[#1A1A1A]" />
              </div>
              <div>
                <span className="block font-sans font-extrabold text-lg tracking-wider text-[#1A1A1A]">
                  EVERFRAME STUDIO
                </span>
                <span className="block text-[8px] uppercase tracking-[0.25em] text-[#C5A880] -mt-1 font-medium">
                  Premium Photo Frames
                </span>
              </div>
            </div>
            <p className="text-[#1A1A1A]/70 font-sans text-sm leading-relaxed max-w-sm">
              "Preserve your most precious moments forever." At EverFrame Studio, we help customers curate their favorite memories with premium design standards and handcrafted frames.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com/balasky63"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#1A1A1A]/10 flex items-center justify-center text-[#1A1A1A]/70 hover:text-white hover:bg-[#D4AF37] transition-all duration-300"
                id="footer-instagram"
                aria-label="Instagram Profile"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://wa.me/919345331683"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#1A1A1A]/10 flex items-center justify-center text-[#1A1A1A]/70 hover:text-white hover:bg-[#D4AF37] transition-all duration-300"
                id="footer-whatsapp"
                aria-label="WhatsApp Chat"
              >
                {/* SVG path of WhatsApp */}
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.731-1.456L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.528 1.975 14.061 1.053 11.453 1.053 6.012 1.053 1.59 5.424 1.585 10.852c-.001 1.764.48 3.484 1.395 5.011l-.423 1.543l4.09-1.072z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-sans font-bold text-xs uppercase tracking-widest text-[#D4AF37] mb-6">
              Quick Navigation
            </h3>
            <ul className="space-y-3 font-sans text-xs">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-[#1A1A1A]/70 hover:text-[#D4AF37] transition-colors flex items-center space-x-1"
                  >
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Info / Mini Map */}
          <div>
            <h3 className="font-sans font-bold text-xs uppercase tracking-widest text-[#D4AF37] mb-6">
              Studio Operations
            </h3>
            <ul className="space-y-4 font-sans text-sm text-[#1A1A1A]/70">
              <li>
                <span className="block text-[#1A1A1A] font-bold text-xs uppercase tracking-wider">WhatsApp Desk</span>
                <a href="tel:+919345331683" className="hover:text-[#D4AF37] transition-colors text-xs font-mono">
                  +91 93453 31683
                </a>
              </li>
              <li>
                <span className="block text-[#1A1A1A] font-bold text-xs uppercase tracking-wider">Direct Message</span>
                <a href="https://instagram.com/balasky63" target="_blank" rel="noopener noreferrer" className="hover:text-[#D4AF37] transition-colors text-xs font-mono">
                  @balasky63
                </a>
              </li>
              <li className="flex items-center space-x-1 text-xs text-[#1A1A1A]/50 pt-2 border-t border-white/40">
                <Star className="h-3 w-3 text-[#D4AF37] fill-[#D4AF37]" />
                <span className="text-[10px] uppercase tracking-wider">India-wide Express delivery</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/40 flex flex-col sm:flex-row items-center justify-between font-sans text-xs text-[#1A1A1A]/50">
          <p>© 2026 EverFrame Studio. Premium Custom Photo Framing Desk.</p>
          <p className="mt-4 sm:mt-0 flex items-center space-x-2">
            <span>Crafted with Integrity</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
