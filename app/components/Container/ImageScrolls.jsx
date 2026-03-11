"use client";
import { useEffect, useState } from 'react';

const galleryImages = [
  // Pre-engagement romantic moments
  'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800&h=600&fit=crop&crop=entropy&auto=format&fm=jpg&q=85',
  'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&h=600&fit=crop&crop=entropy&auto=format&fm=jpg&q=85',
  'https://images.unsplash.com/photo-1574680178057-a065220349b7?w=800&h=600&fit=crop&crop=entropy&auto=format&fm=jpg&q=85',
  
  // Wedding preparations & celebrations
  'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&h=600&fit=crop&crop=entropy&auto=format&fm=jpg&q=85',
  'https://images.unsplash.com/photo-1565732334086-512b575f5026?w=800&h=600&fit=crop&crop=entropy&auto=format&fm=jpg&q=85',
  'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop&crop=entropy&auto=format&fm=jpg&q=85',
  
  // Couple portraits & ceremony moments
  'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=800&h=600&fit=crop&crop=entropy&auto=format&fm=jpg&q=85',
  'https://images.unsplash.com/photo-1522894333382-cf174abd9efa?w=800&h=600&fit=crop&crop=entropy&auto=format&fm=jpg&q=85'
];

const ImageScrolls = () => {
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % galleryImages.length);
    }, 4000); // Slower rotation for better viewing
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="imagescrolls" className="py-24 lg:py-32 bg-gradient-to-br from-rose-50 via-pink-50 to-indigo-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Enhanced Section Title */}
        <div className="text-center mb-24">
          <h2 className="text-5xl lg:text-7xl font-black mb-6 bg-gradient-to-r from-rose-500 via-pink-500 to-orange-500 bg-clip-text text-transparent drop-shadow-2xl leading-tight">
            Our Love Story
          </h2>
          <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-r from-rose-400 to-pink-500 animate-spin-slow blur-xl opacity-30"></div>
          <p className="text-xl lg:text-2xl text-gray-600 font-medium max-w-2xl mx-auto">
            Moments that led to forever 💍✨
          </p>
        </div>

        {/* Enhanced Image Gallery */}
        <div className="relative">
          {/* Decorative elements */}
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-rose-300 to-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-20 -left-20 w-32 h-32 bg-gradient-to-br from-pink-400 to-orange-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-16">
            {galleryImages.map((img, index) => {
              const delay = index * 100;
              return (
                <div 
                  key={index}
                  className={`
                    group relative h-80 lg:h-96 xl:h-[28rem] rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-700 cursor-pointer
                    ${index === activeTab 
                      ? 'ring-8 ring-rose-500/30 ring-offset-4 ring-offset-rose-50 scale-[1.05] z-20 shadow-rose-500/25 shadow-2xl' 
                      : ''
                    }
                    hover:-translate-y-6 hover:scale-[1.06] hover:rotate-1
                    animate-slide-up
                    ${index % 2 === 0 ? 'animate-slide-up-even' : 'animate-slide-up-odd'}
                  `}
                  style={{ 
                    '--delay': `${delay}ms`,
                    animationDelay: `${delay}ms`
                  }}
                >
                  {/* Image */}
                  <div className="absolute inset-0">
                    <img 
                      src={img} 
                      alt={`Love Story Moment ${index + 1}`}
                      className="w-full h-full object-cover group-hover:scale-115 lg:group-hover:scale-120 transition-transform duration-[800ms] ease-out"
                      loading="lazy"
                    />
                  </div>

                  {/* Glass overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-end p-8 lg:p-10"></div>

                  {/* Content overlay */}
                  <div className="absolute bottom-6 left-6 right-6 lg:bottom-8 lg:left-8 lg:right-8 p-6 lg:p-8 backdrop-blur-xl bg-white/20 border border-white/40 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-700 group-hover:translate-y-0 translate-y-4 delay-500 group-hover:scale-105">
                    <h3 className="text-white text-lg lg:text-xl xl:text-2xl font-bold drop-shadow-lg mb-2">
                      Moment {index + 1}
                    </h3>
                    <p className="text-white/90 text-sm lg:text-base font-medium drop-shadow-md">
                      Beautiful memories together
                    </p>
                  </div>

                  {/* Floating hearts for active image */}
                  {index === activeTab && (
                    <>
                      <div className="absolute -top-4 -right-4 w-12 h-12 text-rose-400 animate-float opacity-75">💖</div>
                      <div className="absolute -bottom-4 -left-4 w-10 h-10 text-pink-400 animate-float delay-300 opacity-60">💕</div>
                      <div className="absolute top-1/2 -translate-y-1/2 right-4 w-8 h-8 text-orange-400 animate-bounce delay-600 opacity-70">✨</div>
                    </>
                  )}
                </div>
              );
            })}
          </div>


        </div>
      </div>

      <style jsx>{`
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(60px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes slide-up-even {
          from {
            opacity: 0;
            transform: translateY(80px) scale(0.9) rotate(-2deg);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1) rotate(0deg);
          }
        }
        @keyframes slide-up-odd {
          from {
            opacity: 0;
            transform: translateY(80px) scale(0.9) rotate(2deg);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1) rotate(0deg);
          }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(10deg); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-slide-up { animation: slide-up 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
        .animate-slide-up-even { animation: slide-up-even 1s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
        .animate-slide-up-odd { animation: slide-up-odd 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        .animate-ping { animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite; }
      `}</style>
    </section>
  );
};

export default ImageScrolls;
