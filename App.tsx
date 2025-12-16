import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Work from './components/Work';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Logo from './components/Logo';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  // Navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white font-sans relative">
      
      {/* GLOBAL LIQUID BACKGROUND (Fixed - Monochromatic) */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Blob 1: Deep Zinc */}
        <div className="liquid-blob blob-1 w-[800px] h-[800px] bg-zinc-900 rounded-full top-[-20%] left-[-10%] mix-blend-screen opacity-30"></div>
        {/* Blob 2: Black/Dark Grey */}
        <div className="liquid-blob blob-2 w-[600px] h-[600px] bg-zinc-800 rounded-full bottom-[-10%] right-[-10%] mix-blend-screen opacity-20"></div>
        {/* Blob 3: Subtle Light Grey Hint */}
        <div className="liquid-blob blob-3 w-[500px] h-[500px] bg-neutral-800 rounded-full top-[40%] left-[30%] mix-blend-overlay opacity-10"></div>
        
        {/* Grain/Glass Texture Overlay */}
        <div className="absolute inset-0 bg-transparent backdrop-blur-[1px]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black"></div>
      </div>

      {/* Navigation */}
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${
          scrolled 
            ? 'bg-black/80 backdrop-blur-xl border-white/5 py-4' 
            : 'bg-transparent border-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center h-full">
          {/* Logo Component (SVG) */}
          <div className="flex items-center h-full cursor-default text-white">
            <Logo className="h-7 md:h-9 w-auto opacity-90 hover:opacity-100 transition-opacity" />
          </div>

          {/* Desktop Menu - Inter Fonts */}
          <div className="hidden md:flex items-center gap-10">
             <a href="#home" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors tracking-wide">Home</a>
             <a href="#work" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors tracking-wide">Trabalhos</a>
             
             {/* 10% White Accent Button */}
             <a href="#contact" className="px-8 py-3 bg-white text-black hover:bg-zinc-200 text-xs font-bold tracking-wider uppercase rounded-full transition-all transform hover:scale-105">
              Fale Comigo
            </a>
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden">
             <a href="#contact" className="text-xs font-bold uppercase tracking-wider text-white border border-white/20 px-5 py-2 rounded-full bg-white/5 backdrop-blur-md">Menu</a>
          </div>
        </div>
      </nav>

      <main className="relative z-10">
        <Hero />
        <Work />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default App;