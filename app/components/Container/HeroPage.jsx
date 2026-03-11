"use client";
import { useEffect, useState } from 'react';

const images = [
  'https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&h=1080&fit=crop&crop=entropy&auto=format&fm=jpg&q=80',
  'https://images.unsplash.com/photo-1565732334086-512b575f5026?w=1920&h=1080&fit=crop&crop=entropy&auto=format&fm=jpg&q=80',
  'https://images.unsplash.com/photo-1574680178057-a065220349b7?w=1920&h=1080&fit=crop&crop=entropy&auto=format&fm=jpg&q=80',
  'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1920&h=1080&fit=crop&crop=entropy&auto=format&fm=jpg&q=80',
  'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=1920&h=1080&fit=crop&crop=entropy&auto=format&fm=jpg&q=80'
];

const HeroPage = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [textVisible, setTextVisible] = useState(false);

  useEffect(() => {
    const imageInterval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 4000);

    const textInterval = setInterval(() => {
      setTextVisible(true);
      setTimeout(() => setTextVisible(false), 3000);
    }, 3500);

    return () => {
      clearInterval(imageInterval);
      clearInterval(textInterval);
    };
  }, []);

  return (
    <section id="hero" className="h-screen relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900/20 to-transparent">
      <div className="absolute inset-0">
        <div 
          className="w-full h-full bg-cover bg-center transition-transform duration-[10s] animate-pulse hover:scale-110"
          style={{ 
            backgroundImage: `url(${images[currentImage]})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-pink-500/20 to-black/60"></div>
        </div>
      </div>
      
      {/* TOP-RIGHT Call Button */}
      <a 
        href="tel:+918050819475"
        className="group absolute top-8 right-8 lg:top-12 lg:right-12 z-30 flex items-center gap-2 bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white text-sm lg:text-base font-bold px-4 lg:px-6 py-3 lg:py-4 rounded-2xl shadow-2xl hover:shadow-3xl hover:-translate-y-2 hover:scale-105 transition-all duration-300 backdrop-blur-xl border border-white/20"
        aria-label="Call +91 80508 19475"
      >
        <span className="text-xl lg:text-2xl">📞</span>
        <span className="hidden sm:inline font-mono tracking-wide">+91 80508 19475</span>
        <svg className="w-4 h-4 lg:w-5 lg:h-5 group-hover:translate-x-1 transition-transform duration-300 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} stroke="currentColor" d="M9 5l7 7-7 7" />
        </svg>
      </a>
      
      <div className="relative z-10 text-center text-white max-w-4xl mx-6 px-4 animate-fade-in">
        <h1 className="text-5xl lg:text-7xl font-black mb-4 bg-gradient-to-r from-pink-400 via-rose-400 to-pink-500 bg-clip-text text-transparent drop-shadow-2xl leading-tight">
          K Salman Khan
        </h1>
        <div className="text-4xl lg:text-6xl mb-6 animate-bounce">
          💖 &amp; 💖
        </div>
        <h1 className="text-5xl lg:text-7xl font-black mb-8 bg-gradient-to-r from-pink-400 via-rose-400 to-pink-500 bg-clip-text text-transparent drop-shadow-2xl leading-tight">
          Aisha
        </h1>
        <p className="text-xl lg:text-2xl font-semibold mb-12 opacity-90 tracking-wide">
          Tuesday, June 10, 2026 | 7:00 PM
        </p>
        <div className={`inline-block px-8 py-6 backdrop-blur-xl bg-white/20 border border-white/30 rounded-full text-lg lg:text-xl font-semibold shadow-2xl transition-all duration-700 ${textVisible ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-0 translate-y-8'}`}>
          "A Marriage Gift Awaits Your Blessings"
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-slow">
        <div className="w-8 h-12 border-2 border-white rounded-3xl relative mx-auto">
          <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-1.5 h-2 bg-white rounded-full animate-scroll"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroPage;
