"use client";
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import wedding1 from "../../assets/wedding1.jpg";
import wedding2 from "../../assets/wedding2.jpg";
import wedding3 from "../../assets/wedding3.jpg";
import wedding4 from "../../assets/wedding4.jpg";

const galleryImages = [
  wedding1,
  wedding2,
  wedding3,
  wedding4
];

const ImageScrolls = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [imageErrors, setImageErrors] = useState({});
  const sectionRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((prev) => {
        let next = (prev + 1) % galleryImages.length;
        // Skip images that failed to load
        while (imageErrors[next] && next !== prev) {
          next = (next + 1) % galleryImages.length;
        }
        return next;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, [imageErrors]);

  // Parallax effect on mouse move
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (sectionRef.current) {
        const { left, top, width, height } = sectionRef.current.getBoundingClientRect();
        const x = (e.clientX - left) / width - 0.5;
        const y = (e.clientY - top) / height - 0.5;
        setMousePosition({ x, y });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="imagescrolls" 
      className="relative py-24 lg:py-32 bg-gradient-to-br from-rose-50 via-pink-50 to-indigo-50 overflow-hidden"
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gradient-to-r from-rose-300/20 to-pink-300/20 blur-3xl"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
              scale: Math.random() * 2 + 1,
            }}
            animate={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
              transition: {
                duration: Math.random() * 20 + 10,
                repeat: Infinity,
                repeatType: "reverse",
              },
            }}
            style={{
              width: `${Math.random() * 300 + 100}px`,
              height: `${Math.random() * 300 + 100}px`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Enhanced Section Title with 3D effect */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <motion.h2 
            className="text-5xl lg:text-7xl font-black mb-6 relative"
            style={{
              textShadow: `${mousePosition.x * 10}px ${mousePosition.y * 10}px 20px rgba(244,63,94,0.3)`,
            }}
          >
            <span className="bg-gradient-to-r from-rose-500 via-pink-500 to-orange-500 bg-clip-text text-transparent drop-shadow-2xl leading-tight">
              Our Love Story
            </span>
          </motion.h2>
          
          {/* Animated rings */}
          <motion.div 
            className="relative w-32 h-32 mx-auto mb-8"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-rose-400 to-pink-500 animate-ping opacity-30"></div>
            <div className="absolute inset-2 rounded-full bg-gradient-to-r from-pink-400 to-orange-500 animate-spin blur-xl opacity-40"></div>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl lg:text-2xl text-gray-600 font-medium max-w-2xl mx-auto"
          >
            Moments that led to forever 💍✨
          </motion.p>
        </motion.div>

        {/* Enhanced Image Gallery */}
        <div className="relative">
          {/* Decorative floating elements with parallax */}
          <motion.div 
            className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-rose-300 to-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20"
            animate={{
              x: mousePosition.x * 50,
              y: mousePosition.y * 50,
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 0.5 }}
          />
          <motion.div 
            className="absolute -bottom-20 -left-20 w-32 h-32 bg-gradient-to-br from-pink-400 to-orange-400 rounded-full mix-blend-multiply filter blur-xl opacity-20"
            animate={{
              x: mousePosition.x * -50,
              y: mousePosition.y * -50,
              scale: [1, 1.3, 1],
            }}
            transition={{ duration: 0.5 }}
          />

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-16"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {galleryImages.map((img, index) => {
              const isActive = index === activeTab;
              const isHovered = index === hoveredIndex;

              return (
                <motion.div 
                  key={index}
                  variants={{
                    hidden: { 
                      opacity: 0, 
                      y: 50,
                      scale: 0.8,
                      rotate: index % 2 === 0 ? -5 : 5
                    },
                    visible: { 
                      opacity: 1, 
                      y: 0,
                      scale: 1,
                      rotate: 0,
                      transition: {
                        type: "spring",
                        bounce: 0.4,
                        duration: 0.8,
                        delay: index * 0.1
                      }
                    }
                  }}
                  whileHover={{ 
                    y: -20,
                    scale: 1.08,
                    rotate: index % 2 === 0 ? 2 : -2,
                    transition: { type: "spring", stiffness: 300 }
                  }}
                  onHoverStart={() => setHoveredIndex(index)}
                  onHoverEnd={() => setHoveredIndex(null)}
                  className={`
                    group relative h-80 lg:h-96 xl:h-[28rem] rounded-3xl overflow-hidden shadow-2xl 
                    cursor-pointer transform-gpu
                    ${isActive 
                      ? 'ring-4 ring-rose-500/50 ring-offset-4 ring-offset-rose-50 scale-[1.02] z-20' 
                      : ''
                    }
                  `}
                  style={{
                    transformStyle: 'preserve-3d',
                    perspective: '1000px',
                  }}
                >
                  {/* Image with zoom effect - USING NEXT/IMAGE */}
                  <motion.div 
                    className="absolute inset-0"
                    animate={{
                      scale: isHovered ? 1.15 : 1,
                    }}
                    transition={{ duration: 0.6 }}
                  >
                    <Image
                      src={img}
                      alt={`Love Story Moment ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      priority={index < 4}
                      onError={() => {
                        console.error(`Error loading image: ${index + 1}`);
                        setImageErrors(prev => ({ ...prev, [index]: true }));
                      }}
                    />
                  </motion.div>

                  {/* Gradient overlay with animated opacity */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"
                    animate={{
                      opacity: isHovered || isActive ? 0.8 : 0.4,
                    }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Animated border glow for active image */}
                  {isActive && (
                    <motion.div 
                      className="absolute inset-0 rounded-3xl border-4 border-rose-400"
                      initial={{ opacity: 0, scale: 1.1 }}
                      animate={{ 
                        opacity: [0, 1, 0],
                        scale: [1.1, 1.2, 1.1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  )}

                  {/* Content overlay with slide-up animation */}
                  <motion.div 
                    className="absolute bottom-0 left-0 right-0 p-8"
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ 
                      y: isHovered || isActive ? 0 : 100,
                      opacity: isHovered || isActive ? 1 : 0
                    }}
                    transition={{ 
                      type: "spring",
                      stiffness: 300,
                      damping: 30
                    }}
                  >
                    <motion.h3 
                      className="text-white text-2xl font-bold mb-2"
                      animate={{
                        x: isHovered ? 0 : -20,
                        opacity: isHovered ? 1 : 0
                      }}
                      transition={{ delay: 0.1 }}
                    >
                      Moment {index + 1}
                    </motion.h3>
                    <motion.p 
                      className="text-white/90 text-base"
                      animate={{
                        x: isHovered ? 0 : -20,
                        opacity: isHovered ? 1 : 0
                      }}
                      transition={{ delay: 0.2 }}
                    >
                      Beautiful memories together
                    </motion.p>
                    
                    {/* Decorative line */}
                    <motion.div 
                      className="w-0 h-0.5 bg-rose-400 mt-4"
                      animate={{
                        width: isHovered || isActive ? "50px" : "0px"
                      }}
                      transition={{ delay: 0.3 }}
                    />
                  </motion.div>

                  {/* Floating hearts for active/hovered images */}
                  <AnimatePresence>
                    {(isActive || isHovered) && (
                      <>
                        {[...Array(5)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="absolute text-2xl"
                            initial={{ 
                              x: 50 + i * 30,
                              y: 50,
                              opacity: 0,
                              scale: 0
                            }}
                            animate={{ 
                              x: 50 + i * 30 + (Math.random() - 0.5) * 50,
                              y: -50,
                              opacity: [0, 1, 0],
                              scale: [0, 1, 0],
                              rotate: [0, 180, 360]
                            }}
                            exit={{ opacity: 0, scale: 0 }}
                            transition={{
                              duration: 2,
                              delay: i * 0.1,
                              repeat: Infinity,
                              repeatDelay: 1
                            }}
                          >
                            {i % 2 === 0 ? '💖' : '✨'}
                          </motion.div>
                        ))}
                      </>
                    )}
                  </AnimatePresence>

                  {/* Shine effect on hover */}
                  <motion.div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none"
                    style={{
                      background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.3) 45%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0.3) 55%, transparent 60%)',
                      backgroundSize: '200% 100%',
                    }}
                    animate={{
                      backgroundPosition: ['200% 0', '-200% 0'],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  />
                </motion.div>
              );
            })}
          </motion.div>

          {/* Timeline indicator */}
          <motion.div 
            className="flex justify-center gap-3 mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            {galleryImages.map((_, index) => (
              <motion.button
                key={index}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === activeTab 
                    ? 'w-12 bg-gradient-to-r from-rose-500 to-pink-500' 
                    : 'w-2 bg-gray-300 hover:bg-rose-300'
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setActiveTab(index)}
              />
            ))}
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(10deg); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes ping {
          75%, 100% { transform: scale(2); opacity: 0; }
        }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        .animate-ping { animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite; }
      `}</style>
    </section>
  );
};

export default ImageScrolls;