/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Home from './pages/Home';
import About from './pages/About';
import Gallery from './pages/Gallery';
import Services from './pages/Services';
import Pricing from './pages/Pricing';
import Order from './pages/Order';
import Contact from './pages/Contact';

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-[#FDFBF7] text-[#1A1A1A] selection:bg-[#D4AF37] selection:text-white antialiased relative overflow-hidden">
        {/* Artistic Studio Light Background Rays & Soft Orbs */}
        <div className="absolute top-[-100px] right-[-100px] w-[600px] h-[600px] bg-[#F1ECE4]/80 rounded-full blur-[140px] opacity-75 pointer-events-none z-0" />
        <div className="absolute top-[25%] left-[-200px] w-[700px] h-[700px] bg-[#D4AF37]/15 rounded-full blur-[160px] pointer-events-none z-0 animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-[-100px] left-[-100px] w-[500px] h-[500px] bg-[#EAE3D2] rounded-full blur-[120px] opacity-70 pointer-events-none z-0" />
        <div className="absolute bottom-[30%] right-[-150px] w-[600px] h-[600px] bg-[#D4AF37]/8 rounded-full blur-[140px] pointer-events-none z-0" />
        
        {/* Subtle Luxury Geometric Grid Line - reminiscent of custom framer alignment boards */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.015)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none z-0" />
        <div className="absolute top-0 left-12 right-12 h-full border-x border-[#1A1A1A]/[0.015] pointer-events-none z-0" />

        {/* Navigation Head */}
        <Navbar />

        {/* Dynamic Route Pages Viewport with relative indexing above gradients */}
        <main className="flex-grow relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/services" element={<Services />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/order" element={<Order />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Global floating active support widget */}
        <FloatingWhatsApp />

        {/* Editorial Footer */}
        <Footer />
      </div>
    </Router>
  );
}

