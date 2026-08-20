import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AudioProvider } from './contexts/AudioContext';
import { CartProvider } from './contexts/CartContext';
import { Nav } from './components/Nav';
import { Footer } from './components/Footer';
import { FloatingPlayer } from './components/FloatingPlayer';
import { LicenseModal } from './components/LicenseModal';
import { CartToast } from './components/CartToast';
import { CartDrawer } from './components/CartDrawer';
import { SuccessModal } from './components/SuccessModal';
import { Home } from './pages/Home';
import { Beats } from './pages/Beats';
import { BeatDetail } from './pages/BeatDetail';
import { About } from './pages/About';
import { Licensing } from './pages/Licensing';
import { Cart } from './pages/Cart';

export function App() {
  return (
    <BrowserRouter>
      <AudioProvider>
        <CartProvider>
          <div className="flex min-h-screen w-full flex-col bg-white font-sans text-black">
            <Nav />
            <div className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/beats" element={<Beats />} />
                <Route path="/beats/:beatId" element={<BeatDetail />} />
                <Route path="/about" element={<About />} />
                <Route path="/licensing" element={<Licensing />} />
                <Route path="/cart" element={<Cart />} />
              </Routes>
            </div>
            <Footer />
            <FloatingPlayer />
            <LicenseModal />
            <CartToast />
            <CartDrawer />
            <SuccessModal />
          </div>
        </CartProvider>
      </AudioProvider>
    </BrowserRouter>);
}