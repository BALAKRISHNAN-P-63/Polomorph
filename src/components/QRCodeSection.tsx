import { useState, useEffect } from 'react';
import { QrCode, Download, RefreshCw, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function QRCodeSection() {
  const [siteUrl, setSiteUrl] = useState('');
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  useEffect(() => {
    // Determine the current URL at runtime or fallback to the standard Cloud Run location
    const currentOrigin = window.location.origin || 'https://everframe-studio.com';
    setSiteUrl(currentOrigin);
  }, []);

  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=400x400&color=0-0-0&data=${encodeURIComponent(siteUrl || 'https://everframe-studio.com')}`;

  const downloadQRCode = async () => {
    try {
      setIsDownloading(true);
      const response = await fetch(qrImageUrl);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = 'everframe-studio-qr.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      setIsDownloading(false);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3000);
    } catch (error) {
      console.error('Error downloading QR code:', error);
      setIsDownloading(false);
    }
  };

  return (
    <section className="py-20 bg-transparent" id="qr-code-section">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-4 mb-12"
        >
          <span className="text-xs uppercase font-bold tracking-[0.25em] text-[#D4AF37]">
            Digital Connectivity
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-[#1A1A1A] font-black tracking-tight">
            Scan & Visit Our Studio Desk
          </h2>
          <div className="w-20 h-0.5 bg-[#D4AF37] mx-auto my-4" />
          <p className="text-[#1A1A1A]/70 max-w-xl mx-auto font-sans">
            Scan this unique fast-routing QR code with your smartphone camera to immediately browse our catalog layout, share with loved ones, or reference on-the-go.
          </p>
        </motion.div>
 
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white/45 backdrop-blur-md border border-white/60 rounded-2xl p-8 md:p-12 shadow-2xl max-w-md mx-auto relative overflow-hidden"
        >
          {/* Studio Watermark styling */}
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#D4AF37] via-[#1A1A1A] to-[#D4AF37]" />
 
          <div className="space-y-6 flex flex-col items-center">
            {/* The QR wrapper */}
            <div className="p-4 bg-white border border-neutral-200 rounded-2xl relative group shadow-inner">
              <img
                src={qrImageUrl}
                alt="EverFrame Studio Web URL QR Code"
                className="w-48 h-48 md:w-52 md:h-52 block object-contain"
                referrerPolicy="no-referrer"
              />
              {/* Scan box markers */}
              <div className="absolute top-2 left-2 w-5 h-5 border-t-2 border-l-2 border-[#D4AF37] rounded-tl-sm" />
              <div className="absolute top-2 right-2 w-5 h-5 border-t-2 border-r-2 border-[#D4AF37] rounded-tr-sm" />
              <div className="absolute bottom-2 left-2 w-5 h-5 border-b-2 border-l-2 border-[#D4AF37] rounded-bl-sm" />
              <div className="absolute bottom-2 right-2 w-5 h-5 border-b-2 border-r-2 border-[#D4AF37] rounded-br-sm" />
            </div>
 
            <div className="text-center space-y-1">
              <span className="font-sans font-black text-xs uppercase tracking-[0.2em] text-[#1A1A1A] block">
                {siteUrl ? siteUrl.replace(/^https?:\/\//, '') : 'everframe-studio.com'}
              </span>
              <p className="text-[11px] text-[#1A1A1A]/60 max-w-xs mx-auto leading-relaxed">
                Links directly to our fully optimized mobile application and WhatsApp-connected desk.
              </p>
            </div>
 
            <button
              onClick={downloadQRCode}
              disabled={isDownloading}
              className={`w-full py-3.5 px-6 rounded-full font-sans text-xs font-black uppercase tracking-[0.2em] flex items-center justify-center space-x-2.5 transition-all duration-300 shadow-lg ${
                downloadSuccess
                  ? 'bg-emerald-600 text-white shadow-emerald-600/20'
                  : 'bg-[#1A1A1A] text-white hover:bg-[#D4AF37] hover:text-black hover:scale-[1.02] active:scale-[0.98]'
              }`}
              id="download-qr-btn"
            >
              {isDownloading ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  <span>Generating file...</span>
                </>
              ) : downloadSuccess ? (
                <>
                  <CheckCircle className="h-4 w-4" />
                  <span>QR Code Saved!</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  <span>Download QR Code</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
