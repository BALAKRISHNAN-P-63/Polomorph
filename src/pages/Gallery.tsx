import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data';
import { Maximize2, X, ShoppingBag, Grid } from 'lucide-react';
import FallbackImage from '../components/FallbackImage';
import { GalleryItem } from '../types';

export default function Gallery() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const categoryQuery = searchParams.get('category');
    if (categoryQuery) {
      setSelectedCategory(categoryQuery);
    } else {
      setSelectedCategory('all');
    }
  }, [searchParams]);

  const categories = [
    { value: 'all', label: 'All Works' },
    { value: 'polaroid', label: 'Polaroid Prints' },
    { value: 'mini-polaroid', label: 'Mini Polaroids' }
  ];

  const filteredItems = selectedCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === selectedCategory);

  const handleCategoryChange = (val: string) => {
    setSelectedCategory(val);
    if (val === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: val });
    }
  };

  return (
    <div className="bg-transparent min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Gallery Intro Banner */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-[#D4AF37] font-sans text-xs uppercase font-black tracking-[0.3em] block">
            The Live Showcase
          </span>
          <h1 className="text-3xl md:text-5xl font-serif text-[#1A1A1A] font-black tracking-tight">
            EverFrame Studio Catalog
          </h1>
          <div className="w-20 h-0.5 bg-[#D4AF37] mx-auto" />
          <p className="text-[#1A1A1A]/70 max-w-xl mx-auto leading-relaxed text-sm md:text-base font-sans italic font-light">
            "Life is like a camera. Focus on what's important, capture the good times, and develop from the negatives."
          </p>
        </div>

        {/* Categories Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2.5 md:gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => handleCategoryChange(cat.value)}
              className={`px-6 py-3 rounded-full font-sans text-[10px] md:text-xs font-black uppercase tracking-[0.2em] transition-all duration-300 ${
                selectedCategory === cat.value
                  ? 'bg-[#1A1A1A] text-white shadow-[#1A1A1A]/20 shadow-xl border border-[#1A1A1A] scale-[1.03]'
                  : 'bg-white/40 backdrop-blur-md text-[#1A1A1A] border border-neutral-200/50 hover:bg-white hover:border-[#D4AF37] hover:scale-[1.02]'
              }`}
              id={`filter-${cat.value}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry-Style Responsive Grid Layout */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8"
          id="gallery-masonry-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="break-inside-avoid p-4 sm:p-5 bg-white/40 backdrop-blur-[12px] border border-white/50 shadow-xl hover:shadow-2xl hover:shadow-[#D4AF37]/15 rounded-sm relative group cursor-pointer transition-all duration-500 hover:scale-[1.01] flex flex-col"
                onClick={() => setSelectedItem(item)}
              >
                {/* Image Wrap - Museum Mat border style */}
                <div className="relative overflow-hidden border border-neutral-300 p-1 bg-neutral-50 relative group">
                  <div className="overflow-hidden relative">
                    <FallbackImage
                      src={item.image}
                      alt={item.title}
                      className="w-full object-cover select-none transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    {/* Exquisite nested border */}
                    <div className="absolute inset-0 outline outline-1 outline-neutral-300/80 outline-offset-[-12px] pointer-events-none group-hover:outline-[#D4AF37]/50 transition-colors" />
                  </div>
                  {/* Subtle dark layout overlay on hover */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-11 h-11 rounded-full bg-white text-black flex items-center justify-center shadow-2xl transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      <Maximize2 className="h-4.5 w-4.5 text-[#D4AF37]" />
                    </div>
                  </div>
                </div>

                {/* Info block - elegant bottom space resembling caption cards */}
                <div className="pt-5 pb-1 text-left space-y-2.5">
                  <span className="text-[9px] uppercase font-black tracking-[0.2em] text-[#D4AF37] block">
                    {item.categoryLabel}
                  </span>
                  <h3 className="font-sans font-black text-base text-neutral-900 group-hover:text-[#D4AF37] transition-colors leading-tight">
                    {item.title}
                  </h3>
                  <div className="w-10 h-[1px] bg-neutral-200 group-hover:bg-[#D4AF37] transition-colors" />
                  <p className="text-neutral-500 text-xs font-sans leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Standard empty verification state */}
        {filteredItems.length === 0 && (
          <div className="text-center py-24 bg-white/40 backdrop-blur-[12px] border border-white/50 rounded-sm space-y-4 shadow-xl">
            <Grid className="h-12 w-12 text-[#C5A880] mx-auto opacity-40 animate-pulse" />
            <h3 className="font-sans font-extrabold text-[#1A1A1A] text-lg">
              No items listed yet
            </h3>
            <p className="text-sm text-neutral-500 font-sans max-w-xs mx-auto">
              Check back soon for freshly photographed and framed projects.
            </p>
          </div>
        )}

        {/* Premium Preview Modal Panel */}
        <AnimatePresence>
          {selectedItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/90 backdrop-blur-md"
              onClick={() => setSelectedItem(null)}
              id="gallery-preview-modal"
            >
              <motion.div
                initial={{ scale: 0.94, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.94, y: 15 }}
                transition={{ type: 'spring', duration: 0.45 }}
                className="bg-white/85 backdrop-blur-[12px] text-neutral-900 rounded-sm max-w-3xl w-full overflow-hidden shadow-2xl border border-white/60 relative p-4 sm:p-6"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-8 right-8 z-20 p-2 rounded-full bg-neutral-900 hover:bg-[#D4AF37] text-white hover:text-black transition-all shadow-md group duration-300"
                  aria-label="Close modal preview"
                  id="modal-close-btn"
                >
                  <X className="h-4.5 w-4.5" />
                </button>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Left: Beautiful Scaled Image matted inside the modal */}
                  <div className="relative aspect-square md:aspect-auto md:h-[480px] bg-neutral-50 border border-neutral-300 p-4 rounded-sm flex items-center justify-center">
                    <div className="w-full h-full relative overflow-hidden border border-neutral-200">
                      <FallbackImage
                        src={selectedItem.image}
                        alt={selectedItem.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 outline outline-1 outline-neutral-300/80 outline-offset-[-12px] pointer-events-none" />
                    </div>
                  </div>

                  {/* Right: Rich Details and Call to action */}
                  <div className="p-2 sm:p-4 flex flex-col justify-between space-y-8 md:h-[480px] text-left">
                    <div className="space-y-5">
                      <div>
                        <span className="inline-block bg-[#1A1A1A] text-[#D4AF37] px-3.5 py-1.5 rounded-sm text-[9px] uppercase font-black tracking-widest leading-none">
                          {selectedItem.categoryLabel}
                        </span>
                        <h2 className="text-2xl md:text-3xl font-serif font-black text-neutral-900 mt-3 leading-tight">
                          {selectedItem.title}
                        </h2>
                      </div>
                      
                      <p className="text-neutral-500 text-xs sm:text-sm font-sans leading-relaxed">
                        {selectedItem.description}
                      </p>
                      
                      <div className="pt-5 border-t border-neutral-200 space-y-3">
                        <span className="block text-[10px] uppercase tracking-[0.2em] font-black text-neutral-400">Specifications:</span>
                        <ul className="text-xs text-neutral-600 space-y-2 font-sans">
                          <li className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                            <span>Authentic chemistry-processed silver paper</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                            <span>Thick, writing-friendly white margin borders</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                            <span>Waterproof and smudge-free defensive shield coating</span>
                          </li>
                        </ul>
                      </div>
                    </div>

                    <div className="space-y-3 pt-4">
                      <Link
                        to={`/order?product=${encodeURIComponent(selectedItem.categoryLabel)}`}
                        className="w-full py-4 bg-[#1A1A1A] text-white hover:bg-[#D4AF37] hover:text-black font-sans text-xs font-black uppercase tracking-[0.2em] rounded-full flex items-center justify-center space-x-2.5 transition-all duration-300 shadow-xl hover:scale-[1.02] active:scale-[0.98]"
                        id="modal-order-now-btn"
                      >
                        <ShoppingBag className="h-4.5 w-4.5" />
                        <span>Configure Order Option</span>
                      </Link>
                      <button
                        onClick={() => setSelectedItem(null)}
                        className="w-full text-center py-2.5 text-[10px] uppercase tracking-[0.2em] font-black text-neutral-400 hover:text-[#D4AF37] transition-all"
                      >
                        ← Return to Gallery list
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
