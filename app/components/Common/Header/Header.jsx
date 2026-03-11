"use client";
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active link based on scroll position
      const sections = ['hero', 'imagescrolls', 'map', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveLink(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isMenuOpen && !e.target.closest('nav') && !e.target.closest('button')) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isMenuOpen]);

  const navLinks = [
    { href: '#hero', label: 'Home', icon: '🏠' },
    { href: '#imagescrolls', label: 'Gallery', icon: '📸' },
    { href: '#map', label: 'Venue', icon: '📍' },
    { href: '#contact', label: 'RSVP', icon: '💌' }
  ];

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-xl shadow-2xl' 
          : 'bg-transparent backdrop-blur-sm'
      }`}
    >
      {/* Decorative gradient line */}
      <motion.div 
        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isScrolled ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between relative">
        {/* Logo with proper alignment - FIXED */}
        <motion.a 
          href="#hero"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative group flex flex-col items-start justify-center"
        >
          <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-black bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 bg-clip-text text-transparent leading-tight">
            K Salman Khan
          </div>
          <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-500 mt-0.5">
            <span className="text-pink-400 text-sm sm:text-base">&</span>
            <span className="font-medium tracking-wide">Aysha</span>
          </div>
          
          {/* Animated underline */}
          <motion.div 
            className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-pink-500 to-rose-600"
            initial={{ scaleX: 0 }}
            whileHover={{ scaleX: 1 }}
            transition={{ duration: 0.3 }}
          />
        </motion.a>
        
        {/* Desktop Navigation */}
        <nav className="hidden lg:flex lg:items-center lg:gap-2">
          {navLinks.map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveLink(link.href.substring(1))}
              className={`relative px-4 py-2 rounded-xl font-semibold transition-all duration-300 group overflow-hidden ${
                activeLink === link.href.substring(1)
                  ? 'text-pink-600'
                  : 'text-gray-700 hover:text-pink-600'
              }`}
            >
              {/* Hover background effect */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-pink-50 to-rose-50 rounded-xl"
                initial={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2 }}
              />
              
              {/* Active indicator */}
              {activeLink === link.href.substring(1) && (
                <motion.div 
                  layoutId="activeNav"
                  className="absolute bottom-0 left-3 right-3 h-0.5 bg-gradient-to-r from-pink-500 to-rose-600"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              
              <span className="relative z-10 flex items-center gap-2">
                <span className="text-lg">{link.icon}</span>
                <span>{link.label}</span>
              </span>
            </motion.a>
          ))}
          
          <motion.a 
            href="tel:+919390753237"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="ml-4 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white px-6 py-2.5 rounded-full font-bold shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center gap-2 group relative overflow-hidden"
          >
            {/* Shine effect */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              initial={{ x: '-100%' }}
              whileHover={{ x: '100%' }}
              transition={{ duration: 0.8 }}
            />
            <span className="relative z-10 flex items-center gap-2">
              <motion.span 
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, repeatDelay: 2 }}
                className="text-xl"
              >
                📞
              </motion.span>
              <span className="hidden xl:inline">Call</span>
              <span className="hidden xl:inline font-mono text-sm">+91 93907 53237</span>
              <span className="xl:hidden">Call</span>
            </span>
          </motion.a>
        </nav>
        
        {/* Mobile Menu Button */}
        <motion.button 
          className="lg:hidden flex flex-col justify-center items-end gap-1.5 w-10 h-10 p-2 rounded-xl hover:bg-white/10 transition-all duration-300 relative z-50"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          whileTap={{ scale: 0.9 }}
          aria-label="Toggle menu"
        >
          <motion.span 
            className={`w-6 h-0.5 rounded-full transition-all duration-300 ${
              isScrolled ? 'bg-gray-700' : 'bg-white'
            }`}
            animate={isMenuOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
          />
          <motion.span 
            className={`w-6 h-0.5 rounded-full transition-all duration-300 ${
              isScrolled ? 'bg-gray-700' : 'bg-white'
            }`}
            animate={isMenuOpen ? { opacity: 0, scale: 0 } : { opacity: 1, scale: 1 }}
          />
          <motion.span 
            className={`w-6 h-0.5 rounded-full transition-all duration-300 ${
              isScrolled ? 'bg-gray-700' : 'bg-white'
            }`}
            animate={isMenuOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
          />
        </motion.button>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-0 top-0 left-0 w-full h-screen bg-gradient-to-br from-white via-pink-50 to-rose-50 lg:hidden overflow-y-auto"
              style={{ zIndex: 40 }}
            >
              {/* Decorative elements */}
              <div className="absolute inset-0 overflow-hidden">
                <motion.div 
                  className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-pink-300 to-rose-400 rounded-full blur-3xl opacity-30"
                  animate={{
                    x: [0, 20, 0],
                    y: [0, -20, 0],
                  }}
                  transition={{ duration: 8, repeat: Infinity }}
                />
                <motion.div 
                  className="absolute -bottom-20 -left-20 w-40 h-40 bg-gradient-to-br from-purple-300 to-pink-400 rounded-full blur-3xl opacity-30"
                  animate={{
                    x: [0, -20, 0],
                    y: [0, 20, 0],
                  }}
                  transition={{ duration: 8, repeat: Infinity }}
                />
              </div>

              <nav className="relative z-10 flex flex-col items-center justify-center min-h-screen p-6">
                {/* Close button */}
                <motion.button
                  className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-pink-500 to-rose-600 text-white flex items-center justify-center text-xl sm:text-2xl shadow-2xl"
                  onClick={() => setIsMenuOpen(false)}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                >
                  ✕
                </motion.button>

                {/* Wedding couple names - FIXED ALIGNMENT */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-center mb-12 sm:mb-16"
                >
                  <h2 className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 bg-clip-text text-transparent mb-2 leading-tight">
                    K Salman Khan
                  </h2>
                  <div className="flex items-center justify-center gap-2 sm:gap-3 my-2">
                    <div className="w-8 sm:w-10 h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent"></div>
                    <span className="text-xl sm:text-2xl text-rose-400 font-light italic">&</span>
                    <div className="w-8 sm:w-10 h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent"></div>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-purple-500 via-rose-500 to-pink-600 bg-clip-text text-transparent leading-tight">
                    Aysha
                  </h2>
                </motion.div>

                {/* Navigation links */}
                <div className="space-y-3 sm:space-y-4 w-full max-w-xs sm:max-w-sm">
                  {navLinks.map((link, index) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 + 0.2 }}
                      onClick={() => setIsMenuOpen(false)}
                      className={`block w-full text-center px-6 sm:px-8 py-4 sm:py-5 rounded-xl sm:rounded-2xl font-bold text-base sm:text-xl transition-all duration-300 relative overflow-hidden group ${
                        activeLink === link.href.substring(1)
                          ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-2xl'
                          : 'bg-white/80 backdrop-blur-sm text-gray-800 hover:bg-gradient-to-r hover:from-pink-500 hover:to-rose-600 hover:text-white shadow-xl'
                      }`}
                    >
                      {/* Shine effect */}
                      <motion.div 
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                        initial={{ x: '-100%' }}
                        whileHover={{ x: '100%' }}
                        transition={{ duration: 0.8 }}
                      />
                      <span className="relative z-10 flex items-center justify-center gap-2 sm:gap-3">
                        <span className="text-xl sm:text-2xl">{link.icon}</span>
                        <span>{link.label}</span>
                      </span>
                    </motion.a>
                  ))}
                </div>

                {/* Call button for mobile */}
                <motion.a 
                  href="tel:+919390753237"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="mt-6 sm:mt-8 w-full max-w-xs sm:max-w-sm bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white px-6 sm:px-8 py-4 sm:py-5 rounded-xl sm:rounded-2xl font-bold text-base sm:text-xl shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center gap-2 sm:gap-3 group"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.span 
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="text-xl sm:text-2xl"
                  >
                    📞
                  </motion.span>
                  <span className="text-sm sm:text-base">+91 93907 53237</span>
                </motion.a>

                {/* Wedding date */}
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="mt-8 sm:mt-12 text-xs sm:text-sm text-gray-500 font-medium"
                >
                  Tuesday, June 10, 2026 | 11:00 AM
                </motion.p>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Header;