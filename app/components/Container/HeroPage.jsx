"use client";
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import wedding1 from "../../assets/wedding1.jpg";
import wedding2 from "../../assets/wedding2.jpg";
import wedding3 from "../../assets/wedding3.jpg";
import wedding4 from "../../assets/wedding4.jpg";

const HeroSection = () => {
  // Array of images for the crossfade effect
  const images = [
    wedding1,
    wedding2,
    wedding3,
    wedding4
  ];

  const [currentImage, setCurrentImage] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState(true);
  const [imageErrors, setImageErrors] = useState({});

  // Auto-rotate images every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => {
        let next = (prev + 1) % images.length;
        // Skip images that failed to load
        while (imageErrors[next] && next !== prev) {
          next = (next + 1) % images.length;
        }
        return next;
      });
    }, 5000);
    
    return () => clearInterval(timer);
  }, [images.length, imageErrors]);

  // Get current image (skip errored images)
  const getCurrentValidImage = () => {
    let current = currentImage;
    if (imageErrors[current]) {
      // Find first non-errored image
      for (let i = 0; i < images.length; i++) {
        if (!imageErrors[i]) {
          return i;
        }
      }
    }
    return current;
  };

  const validImageIndex = getCurrentValidImage();

  return (
    <section className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-rose-900 via-pink-900 to-purple-900">
      
      {/* 1. Cinematic Image Crossfade with Ken Burns Effect */}
      <div className="absolute inset-0 w-full h-full">
        <AnimatePresence mode="wait">
          {!imageErrors[validImageIndex] && (
            <motion.div
              key={validImageIndex}
              initial={{ opacity: 0, scale: 1.2 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full"
            >
              {/* Using Next.js Image component with imported images */}
              <Image
                src={images[validImageIndex]}
                alt={`Wedding couple ${validImageIndex + 1}`}
                fill
                className="object-cover"
                priority={validImageIndex === 0}
                sizes="100vw"
                onError={() => {
                  console.error(`Error loading image: ${validImageIndex + 1}`);
                  setImageErrors(prev => ({ ...prev, [validImageIndex]: true }));
                }}
              />
              
              {/* Multi-layer gradient overlay for better text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
              <div className="absolute inset-0 bg-gradient-to-b from-rose-900/30 via-transparent to-purple-900/30"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50"></div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Fallback background if all images fail */}
      {Object.keys(imageErrors).length === images.length && (
        <div className="absolute inset-0 bg-gradient-to-br from-rose-600 via-pink-600 to-purple-600">
          {/* Simple pattern overlay */}
          <div className="absolute inset-0 opacity-20" 
               style={{
                 backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                 backgroundSize: '40px 40px'
               }}>
          </div>
          {/* Decorative elements */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-white/10 text-9xl font-serif">❤️</div>
          </div>
        </div>
      )}

      {/* Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white px-4 sm:px-6 lg:px-8">
        
        {/* Top Right Call Button - FIXED POSITIONING */}
        <motion.a 
          href="tel:+919390753237"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="fixed top-6 right-4 sm:top-28 sm:right-6 lg:top-32 lg:right-12 z-50 flex items-center gap-2 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white text-sm sm:text-base font-bold px-4 sm:px-5 lg:px-6 py-2.5 sm:py-3 rounded-full shadow-2xl hover:shadow-rose-500/25 hover:scale-105 transition-all duration-300 border border-white/20 backdrop-blur-sm"
          aria-label="Call +91 93907 53237"
        >
          <motion.span 
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, repeatDelay: 2 }}
            className="text-lg sm:text-xl lg:text-2xl"
          >
            📞
          </motion.span>
          <span className="hidden sm:inline font-mono tracking-wider">+91 93907 53237</span>
          <span className="sm:hidden font-mono">Call</span>
        </motion.a>

        {/* Main Wedding Text Content */}
        <div className="text-center max-w-4xl mx-auto space-y-4 sm:space-y-6">
          
          {/* Groom's Name */}
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif font-black"
          >
            <span className="bg-gradient-to-r from-rose-200 via-white to-pink-200 bg-clip-text text-transparent drop-shadow-2xl">
              K Salman Khan
            </span>
          </motion.h1>

          {/* Decorative Hearts with Animation */}
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", bounce: 0.5, duration: 1, delay: 0.6 }}
            className="flex items-center justify-center gap-3 sm:gap-4"
          >
            <motion.span 
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0]
              }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-3xl sm:text-4xl md:text-5xl"
            >
              💖
            </motion.span>
            <span className="text-rose-300 text-xl sm:text-2xl md:text-3xl font-light italic">&</span>
            <motion.span 
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, -10, 10, 0]
              }}
              transition={{ repeat: Infinity, duration: 2, delay: 0.3 }}
              className="text-3xl sm:text-4xl md:text-5xl"
            >
              💖
            </motion.span>
          </motion.div>

          {/* Bride's Name */}
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif font-black"
          >
            <span className="bg-gradient-to-r from-pink-200 via-white to-rose-200 bg-clip-text text-transparent drop-shadow-2xl">
              Aysha
            </span>
          </motion.h1>

          {/* Wedding Date and Time */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="space-y-2"
          >
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-rose-100 drop-shadow-lg">
              Tuesday, June 10, 2026
            </p>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-rose-200/90 font-medium drop-shadow-lg">
              11:00 AM Onwards
            </p>
          </motion.div>

          {/* Marriage Gift Text with Glow Effect */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="pt-4 sm:pt-6"
          >
            <motion.div 
              animate={{ 
                boxShadow: [
                  "0 0 20px rgba(244, 63, 94, 0.3)",
                  "0 0 40px rgba(244, 63, 94, 0.6)",
                  "0 0 20px rgba(244, 63, 94, 0.3)"
                ]
              }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="inline-block px-6 sm:px-8 py-3 sm:py-4 backdrop-blur-md bg-white/10 border border-rose-300/30 rounded-full shadow-2xl"
            >
              <span className="text-base sm:text-lg md:text-xl font-medium flex items-center gap-2">
                <span className="text-2xl sm:text-3xl animate-bounce">🎁</span>
                <span className="bg-gradient-to-r from-rose-100 to-pink-100 bg-clip-text text-transparent">
                  "A Marriage Gift Awaits Your Blessings"
                </span>
                <span className="text-2xl sm:text-3xl animate-bounce delay-100">🎁</span>
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Down Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        >
          <span className="text-white/60 text-xs sm:text-sm tracking-widest uppercase">Scroll</span>
          <div className="w-5 sm:w-6 h-8 sm:h-10 border-2 border-white/40 rounded-full flex justify-center pt-1 sm:pt-2">
            <motion.div 
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="w-1 h-1.5 sm:w-1.5 sm:h-2 bg-rose-300 rounded-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;