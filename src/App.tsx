/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import Lenis from '@studio-freight/lenis';
import { VideoBackground } from './components/VideoBackground';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';

function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  
  return null;
}

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.2,
      touchMultiplier: 2,
    });

    lenis.on('scroll', ScrollTrigger.update);

    function update(time: number) {
      lenis.raf(time * 1000);
    }

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(update);
    };
  }, []);

  return null;
}

function DynamicBackground() {
  const { pathname } = useLocation();
  let src = "https://videos.pexels.com/video-files/20481078/20481078-hd_1920_1080_30fps.mp4";
  
  if (pathname === '/about') {
    src = "https://videos.pexels.com/video-files/20481077/20481077-hd_1920_1080_30fps.mp4";
  } else if (pathname === '/contact') {
    src = "https://www.pexels.com/download/video/10343918/";
  }

  return <VideoBackground src={src} />;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} className="w-full h-full">
        <Routes location={location}>
          <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
          <Route path="/about" element={<PageWrapper><AboutUs /></PageWrapper>} />
          <Route path="/contact" element={<PageWrapper><ContactUs /></PageWrapper>} />
          <Route path="*" element={<PageWrapper><Home /></PageWrapper>} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <SmoothScroll />
      <CustomCursor />
      <div className="relative min-h-screen text-white font-sans overflow-x-hidden cursor-none">
        <DynamicBackground />
        
        <div className="relative z-50 pointer-events-none">
          <Navbar />
        </div>

        <MaskedContent>
          <AnimatedRoutes />
          <Footer />
        </MaskedContent>
      </div>
    </BrowserRouter>
  );
}

function MaskedContent({ children }: { children: React.ReactNode }) {
  const maskRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const isAbout = pathname === '/about';

  useEffect(() => {
    let ticking = false;
    const updateMask = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (maskRef.current && !isAbout) {
            const y = window.scrollY;
            maskRef.current.style.webkitMaskPosition = `0px ${y}px`;
            maskRef.current.style.maskPosition = `0px ${y}px`;
          }
        });
        ticking = true;
      }
      requestAnimationFrame(() => { ticking = false; });
    };
    
    window.addEventListener('scroll', updateMask, { passive: true });
    window.addEventListener('resize', updateMask, { passive: true });
    updateMask();
    
    return () => {
      window.removeEventListener('scroll', updateMask);
      window.removeEventListener('resize', updateMask);
    };
  }, [isAbout]);

  return (
    <div 
      ref={maskRef}
      className={`relative z-10 ${isAbout ? '' : 'pointer-events-none'}`}
      style={isAbout ? {} : {
        WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 50%, transparent 90%, transparent 100%)',
        WebkitMaskSize: '100% 100vh',
        WebkitMaskRepeat: 'no-repeat',
        maskImage: 'linear-gradient(to bottom, black 0%, black 50%, transparent 90%, transparent 100%)',
        maskSize: '100% 100vh',
        maskRepeat: 'no-repeat',
      }}
    >
      <div className="pointer-events-auto">
        {children}
      </div>
    </div>
  );
}
