import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Camera, Menu, X, Instagram, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Services', path: '/services' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Order', path: '/order' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white/30 backdrop-blur-md border-b border-white/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group" id="nav-logo">
            <div className="w-8 h-8 border-2 border-[#D4AF37] flex items-center justify-center transition-transform group-hover:rotate-6 duration-300">
              <div className="w-4 h-4 bg-[#1A1A1A] group-hover:bg-[#D4AF37] transition-all" />
            </div>
            <div>
              <span className="block font-sans font-bold text-lg tracking-tight uppercase text-[#1A1A1A]">
                EverFrame<span className="font-light text-[#D4AF37]">Studio</span>
              </span>
              <span className="block text-[8px] uppercase tracking-[0.25em] text-[#C5A880] -mt-1 font-medium">
                Premium Photo Frames
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                id={`nav-link-${link.name.toLowerCase()}`}
                className={`relative px-4 py-2 font-sans text-[10px] uppercase tracking-[0.22em] font-black transition-all duration-300 ${
                  isActive(link.path)
                    ? 'text-black'
                    : 'text-[#1A1A1A]/70 hover:text-[#D4AF37]'
                }`}
              >
                {link.name}
                {isActive(link.path) && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-4 right-4 h-[2px] bg-[#D4AF37]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
            <Link
              to="/order"
              id="nav-order-cta"
              className="ml-4 px-6 py-2.5 bg-[#1A1A1A] text-white hover:bg-[#D4AF37] hover:text-black text-[10px] uppercase tracking-[0.2em] font-black rounded-full transition-all duration-300 shadow-xl shadow-black/5 hover:scale-[1.03] active:scale-[0.98]"
            >
              Order Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-black hover:text-[#D4AF37] hover:bg-[#F1ECE4]/50 focus:outline-none transition-colors"
              aria-label="Toggle navigation menu"
              id="nav-menu-toggle"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden border-t border-white/40 bg-white/90 backdrop-blur-md overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-2">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  id={`nav-mobile-link-${link.name.toLowerCase()}`}
                  className={`block px-4 py-2.5 rounded-lg text-sm font-bold uppercase tracking-wider transition-colors ${
                    isActive(link.path)
                      ? 'bg-black/5 text-[#D4AF37] border-l-4 border-[#D4AF37]'
                      : 'text-[#1A1A1A]/70 hover:bg-black/5 hover:text-black'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-black/5 flex flex-col space-y-3">
                <Link
                  to="/order"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center py-3 bg-[#1A1A1A] text-white rounded font-bold uppercase tracking-widest text-xs hover:bg-[#D4AF37] transition-colors"
                >
                  Place New Order
                </Link>
                <div className="flex justify-center space-x-6 py-2 text-[#6B5E4C]">
                  <a href="https://instagram.com/balasky63" target="_blank" rel="noopener noreferrer" className="hover:text-black">
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a href="https://wa.me/919345331683" target="_blank" rel="noopener noreferrer" className="hover:text-black">
                    <Phone className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
