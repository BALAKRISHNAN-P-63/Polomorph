import { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Star, HelpCircle, PhoneCall, Gift, CheckCircle } from 'lucide-react';

export default function Order() {
  const [searchParams] = useSearchParams();

  // Prefill via Search params if redirected from Gallery or Pricing
  const queryProduct = searchParams.get('product') || 'Classic Square Polaroids';
  const queryQuantityStr = searchParams.get('quantity') || '10';
  const queryQuantityVal = parseInt(queryQuantityStr, 10);
  const initialQuantity = isNaN(queryQuantityVal) ? 10 : queryQuantityVal;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [productType, setProductType] = useState(queryProduct);
  const [quantity, setQuantity] = useState<number | ''>(initialQuantity);
  const [notes, setNotes] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [validationError, setValidationError] = useState('');

  // Sync search parameters if they change
  useEffect(() => {
    if (searchParams.get('product')) {
      setProductType(searchParams.get('product') || 'Classic Square Polaroids');
    }
    if (searchParams.get('quantity')) {
      const q = parseInt(searchParams.get('quantity') || '10', 10);
      setQuantity(isNaN(q) ? 10 : q);
    }
  }, [searchParams]);

  const productOptions = [
    'Classic Square Polaroids',
    'Pocket Mini Polaroids'
  ];

  // Pricing calculation rules:
  // if quantity is exactly 10 photos: Total Price = ₹200.
  // Otherwise: Total Price = Quantity * 25.
  const numericQuantity = typeof quantity === 'number' ? quantity : 0;
  const isSpecialOffer = numericQuantity === 10;
  const totalAmount = isSpecialOffer ? 200 : numericQuantity * 25;

  const handleQuantityChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val === '') {
      setQuantity('');
    } else {
      const num = parseInt(val, 10);
      if (!isNaN(num) && num >= 0) {
        setQuantity(num);
      }
    }
  };

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    setValidationError('');

    if (!name.trim()) {
      setValidationError('Please specify your name so we can reference your keepsakes.');
      return;
    }
    if (!phone.trim()) {
      setValidationError('Please specify a valid reference phone number.');
      return;
    }
    if (numericQuantity <= 0) {
      setValidationError('Please select at least 1 photo for your order package.');
      return;
    }

    // Prepare WhatsApp Message Redirection
    const message = `Hello EverFrame Studio,

Customer Name: ${name.trim()}
Phone Number: ${phone.trim()}
Product Type: ${productType}
Number of Photos: ${numericQuantity}
Total Amount: ₹${totalAmount}
Additional Notes: ${notes.trim() ? notes.trim() : 'None'}

I would like to place an order.`;

    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/919345331683?text=${encodedText}`;

    // Redirect to WhatsApp desk
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="bg-transparent min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-[#D4AF37] font-sans text-xs uppercase font-black tracking-[0.3em] block animate-fade-in">
            Instant Studio Checkout
          </span>
          <h1 className="text-3xl md:text-5xl font-serif text-[#1A1A1A] font-black tracking-tight">
            Configure Your Keepsake Box
          </h1>
          <div className="w-20 h-0.5 bg-[#D4AF37] mx-auto" />
          <p className="text-[#1A1A1A]/70 max-w-xl mx-auto leading-relaxed text-sm md:text-base font-sans italic font-light">
            "Memories are hand-held treasures. Print the moments you never want to forget."
          </p>
        </div>

        {/* Outer Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Order Details Column - Premium Stationery Paper Card */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/40 backdrop-blur-[12px] border border-white/50 shadow-xl p-6 sm:p-10 rounded-sm relative overflow-hidden"
              style={{ backgroundImage: 'radial-gradient(#1a1a1a/0.01 1px, transparent 1px)', backgroundSize: '24px 24px' }}
            >
              {/* Premium Gold Header indicator line */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#D4AF37] via-[#1A1A1A] to-[#D4AF37]" />

              <form onSubmit={handlePlaceOrder} className="space-y-8">
                
                {/* Form Group: Name */}
                <div className="space-y-2 text-left">
                  <label htmlFor="customer-name" className="block text-xs uppercase tracking-[0.2em] font-black text-[#1A1A1A]">
                    Customer Identity / Name *
                  </label>
                  <input
                    type="text"
                    id="customer-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Priyanjali Roy"
                    className="w-full px-1 py-3 bg-transparent border-b border-neutral-300 font-sans text-sm outline-none focus:border-[#D4AF37] transition-all placeholder:text-neutral-300 rounded-none focus:placeholder-transparent"
                    required
                  />
                </div>

                {/* Form Group: Phone */}
                <div className="space-y-2 text-left">
                  <label htmlFor="customer-phone" className="block text-xs uppercase tracking-[0.2em] font-black text-[#1A1A1A]">
                    Contact WhatsApp ID *
                  </label>
                  <input
                    type="tel"
                    id="customer-phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +91 98765 43210"
                    className="w-full px-1 py-3 bg-transparent border-b border-neutral-300 font-sans text-sm outline-none focus:border-[#D4AF37] transition-all placeholder:text-neutral-300 rounded-none focus:placeholder-transparent"
                    required
                  />
                </div>

                {/* Form Group: Product Selection */}
                <div className="space-y-2 text-left">
                  <label htmlFor="product-type" className="block text-xs uppercase tracking-[0.2em] font-black text-[#1A1A1A]">
                    Select Polaroid Print Style *
                  </label>
                  <select
                    id="product-type"
                    value={productType}
                    onChange={(e) => setProductType(e.target.value)}
                    className="w-full px-1 py-3 bg-transparent border-b border-neutral-300 font-sans text-sm outline-none focus:border-[#D4AF37] transition-all text-neutral-800 rounded-none cursor-pointer"
                  >
                    {productOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#FAF8F4]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Form Group: Number of Photos */}
                <div className="space-y-3.5 text-left">
                  <label htmlFor="quantity-input" className="block text-xs uppercase tracking-[0.2em] font-black text-[#1A1A1A]">
                    Selected Keepsake Quantity *
                  </label>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <input
                      type="number"
                      id="quantity-input"
                      value={quantity}
                      onChange={handleQuantityChange}
                      min="1"
                      placeholder="e.g. 10"
                      className="w-32 px-4 py-3 bg-white border border-neutral-300 font-sans text-sm outline-none focus:border-[#D4AF37] rounded-sm text-center font-black"
                      required
                    />
                    <div className="text-xs font-sans">
                      {isSpecialOffer ? (
                        <span className="text-emerald-700 font-bold bg-emerald-50 px-3 py-1.5 rounded-sm border border-emerald-200/50 block sm:inline-block">
                          🎉 Flat Rate Promo Activation: ₹200 Total!
                        </span>
                      ) : (
                        <span className="text-neutral-500 italic">Pre-scaled standard pricing ledger: ₹25 / photo</span>
                      )}
                    </div>
                  </div>
                </div>


                {/* Form Group: Additional Notes */}
                <div className="space-y-2 text-left">
                  <label htmlFor="order-notes" className="block text-xs uppercase tracking-[0.2em] font-black text-[#1A1A1A]">
                    Artisan Alignment Notes / Wishes
                  </label>
                  <textarea
                    id="order-notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                    placeholder="Wishes, handwritten margin captions, custom dates, crop directions, or border colors..."
                    className="w-full px-1 py-3 bg-transparent border-b border-neutral-300 font-sans text-sm outline-none focus:border-[#D4AF37] transition-all placeholder:text-neutral-300 rounded-none focus:placeholder-transparent resize-none"
                  />
                </div>

                {/* Error Banner */}
                {validationError && (
                  <div className="p-4 bg-rose-50 text-rose-700 rounded-sm text-xs leading-relaxed font-sans border border-rose-200 text-left">
                    ⚠️ {validationError}
                  </div>
                )}

                {/* Place Order CTA Button */}
                <button
                  type="submit"
                  className="w-full py-4.5 bg-[#1A1A1A] text-white hover:bg-[#D4AF37] hover:text-black font-sans text-xs font-black uppercase tracking-[0.22em] rounded-full flex items-center justify-center space-x-3 transition-all duration-300 shadow-xl hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                  id="submit-order-form-btn"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12.031 7.679c.924 0 1.674-.75 1.674-1.674 0-.924-.75-1.674-1.674-1.674-.924 0-1.674.75-1.674 1.674 0 .924.75 1.674 1.674 1.674zm0 .924c-2.428 0-4.4-1.972-4.4-4.4S9.603-.22 12.031-.22s4.4 1.972 4.4 4.4-1.972 4.4-4.4 4.4zm.016 1.047c-2.128 0-4.084 1.045-5.26 2.766L3.13 17.653A2.89 2.89 0 0 0 5.485 22.2h13.102a2.89 2.89 0 0 0 2.355-4.547L17.31 12.416a6.115 6.115 0 0 0-5.263-2.766zm-4.116 3.4c.754-1.096 1.996-1.747 3.328-1.747s2.574.65 3.328 1.747l3.655 5.232a.89.89 0 0 1-.722 1.397H5.483a.89.89 0 0 1-.722-1.397l3.655-5.232z" />
                  </svg>
                  <span>Verify Specs & Launch Desk</span>
                </button>
              </form>
            </motion.div>
          </div>

          {/* Pricing Ledger Board Panel - Antique Receipts style */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white/40 backdrop-blur-[12px] text-neutral-900 rounded-sm p-6 sm:p-8 shadow-2xl space-y-6 relative border border-white/50 text-left"
            >
              {/* Gold luxury hair indicator */}
              <div className="absolute top-0 right-0 w-[5px] h-full bg-[#D4AF37]" />
              
              <h3 className="font-serif italic text-lg text-[#D4AF37] border-b border-neutral-200 pb-3 font-light tracking-wide">
                Studio Cost Ledger
              </h3>

              <div className="space-y-4 font-mono text-xs text-neutral-600">
                
                {/* Rule list item */}
                <div className="flex justify-between items-center">
                  <span>UNIT TARIFF RATE:</span>
                  <span className="font-bold text-neutral-900">₹25.00 INR</span>
                </div>

                {/* Photo quantity selected row */}
                <div className="flex justify-between items-center">
                  <span>COUNT CHANNELS:</span>
                  <span className="font-bold text-[#D4AF37] text-sm">{numericQuantity} Units</span>
                </div>


                <div className="border-t border-dashed border-neutral-200 my-2" />

                {/* Highlight Special Offer discount if 10 */}
                {isSpecialOffer && (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-sm p-3.5 flex justify-between items-center text-xs text-emerald-700">
                    <span className="flex items-center space-x-2">
                      <Gift className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                      <span>Flat Promo Activated:</span>
                    </span>
                    <span className="font-black">-₹50.00 Saved</span>
                  </div>
                )}

                {/* Total Ledger row */}
                <div className="pt-4 border-t border-neutral-200 flex justify-between items-baseline">
                  <span className="font-sans text-xs uppercase tracking-widest font-black text-neutral-500">ESTIMATED DUE:</span>
                  <span className="text-3xl font-sans font-black text-neutral-900" id="live-total-price">
                    ₹{totalAmount}.00
                  </span>
                </div>
              </div>

              {/* Informative Step instructions */}
              <div className="pt-5 border-t border-neutral-200 text-[11px] text-neutral-500 leading-relaxed font-sans space-y-3.5">
                <span className="block font-black text-neutral-600 uppercase tracking-[0.2em] text-[10px] text-[#D4AF37]">Fulfillment Steps:</span>
                <p className="flex items-start gap-2">
                  <span className="text-[#D4AF37] font-black shrink-0">I.</span>
                  <span>Confirm alignment inputs above (do not attempt files attachment on this page).</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-[#D4AF37] font-black shrink-0">II.</span>
                  <span>Click raw checkout button, prefilled configuration message compiles.</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-[#D4AF37] font-black shrink-0">III.</span>
                  <span>WhatsApp triggers. Send message and easily drag-and-drop raw pictures!</span>
                </p>
              </div>
            </motion.div>

            {/* Quick Pricing Examples Checklist */}
            <div className="bg-white/40 backdrop-blur-[12px] border border-white/50 shadow-xl p-6 rounded-sm text-left">
              <span className="block font-black text-[#1A1A1A] uppercase tracking-[0.2em] text-[10px] mb-4">
                Reference Pricing Grid
              </span>
              <ul className="space-y-3 font-sans text-xs">
                <li className="flex justify-between text-neutral-500">
                  <span>5 Keepsake Prints:</span>
                  <span className="font-black text-[#1A1A1A]">₹125.00</span>
                </li>
                <li className="flex justify-between text-emerald-800 font-bold bg-emerald-55/65 px-2.5 py-1.5 rounded-sm border border-emerald-100">
                  <span>10 Keepsake Prints (Flat):</span>
                  <span>₹200.00</span>
                </li>
                <li className="flex justify-between text-neutral-500">
                  <span>12 Keepsake Prints:</span>
                  <span className="font-black text-[#1A1A1A]">₹300.00</span>
                </li>
                <li className="flex justify-between text-neutral-500">
                  <span>20 Keepsake Prints:</span>
                  <span className="font-black text-[#1A1A1A]">₹500.00</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
