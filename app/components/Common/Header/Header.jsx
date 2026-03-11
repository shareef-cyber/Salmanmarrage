"use client";
// Header.jsx - FIXED VERSION
import { useEffect, useState } from 'react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 w-full bg-white/95 backdrop-blur-xl z-50 transition-all duration-300 shadow-lg ${isScrolled ? 'bg-white/98 shadow-2xl' : ''}`}>
      <div className="max-w-6xl mx-auto px-5 lg:px-6 h-20 flex items-center justify-between">
        <div className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-rose-600 bg-clip-text text-transparent">
          K Salman Khan & Aisha
        </div>
        
        {/* FIXED: Removed duplicate classes and simplified */}
        <nav className={`lg:flex lg:items-center lg:gap-8 absolute lg:static top-20 left-0 w-full h-screen lg:h-auto bg-white lg:bg-transparent shadow-2xl lg:shadow-none flex flex-col lg:flex-row justify-center items-center pt-20 lg:pt-0 transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
          <a 
            href="#hero" 
            className="text-lg font-semibold text-gray-700 hover:text-pink-500 px-4 py-3 mx-2 rounded-lg transition-all duration-300 hover:-translate-y-1 hover:bg-pink-50 relative group"
            onClick={() => setIsMenuOpen(false)}
          >
            <span className="relative z-10">Home</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-pink-500 to-rose-600 transition-all duration-300 group-hover:w-full"></span>
          </a>
          
          <a 
            href="#imagescrolls" 
            className="text-lg font-semibold text-gray-700 hover:text-pink-500 px-4 py-3 mx-2 rounded-lg transition-all duration-300 hover:-translate-y-1 hover:bg-pink-50 relative group"
            onClick={() => setIsMenuOpen(false)}
          >
            <span className="relative z-10">Gallery</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-pink-500 to-rose-600 transition-all duration-300 group-hover:w-full"></span>
          </a>
          
          <a 
            href="#map" 
            className="text-lg font-semibold text-gray-700 hover:text-pink-500 px-4 py-3 mx-2 rounded-lg transition-all duration-300 hover:-translate-y-1 hover:bg-pink-50 relative group"
            onClick={() => setIsMenuOpen(false)}
          >
            <span className="relative z-10">Venue</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-pink-500 to-rose-600 transition-all duration-300 group-hover:w-full"></span>
          </a>
          
          <a 
            href="#contact" 
            className="text-lg font-semibold text-gray-700 hover:text-pink-500 px-4 py-3 mx-2 rounded-lg transition-all duration-300 hover:-translate-y-1 hover:bg-pink-50 relative group"
            onClick={() => setIsMenuOpen(false)}
          >
            <span className="relative z-10">RSVP</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-pink-500 to-rose-600 transition-all duration-300 group-hover:w-full"></span>
          </a>
          
          <a 
            href="tel:+919876543210" 
            className="bg-gradient-to-r from-pink-500 to-rose-600 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-2xl hover:-translate-y-1 hover:scale-105 transition-all duration-300 text-base mx-2 whitespace-nowrap"
          >
            📞 Call Us
          </a>
        </nav>
        
        <button 
          className="lg:hidden flex flex-col justify-center items-end gap-1.5 w-10 h-10 p-2 rounded-xl hover:bg-gray-100 transition-all duration-300"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`w-6 h-0.5 bg-gray-700 rounded transition-all duration-300 origin-center ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-gray-700 rounded transition-all duration-300 ${isMenuOpen ? 'opacity-0 scale-0' : 'opacity-100 scale-100'}`}></span>
          <span className={`w-6 h-0.5 bg-gray-700 rounded transition-all duration-300 origin-center ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
        </button>
      </div>
    </header>
  );
};

export default Header;
