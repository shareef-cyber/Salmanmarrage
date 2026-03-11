"use client";
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    wishes: '',
    attending: ''
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState({});
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const sectionRef = useRef(null);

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

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!formData.phone || !phoneRegex.test(formData.phone.replace(/[\s-]/g, ''))) {
      newErrors.phone = 'Valid phone number required (10 digits)';
    }

    if (!formData.wishes.trim()) {
      newErrors.wishes = 'Please share your blessings';
    } else if (formData.wishes.trim().length < 10) {
      newErrors.wishes = 'Blessings should be at least 10 characters';
    }

    if (!formData.attending) {
      newErrors.attending = 'Please let us know if you can attend';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleBlur = (e) => {
    setTouched({ ...touched, [e.target.name]: true });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitted(true);
      setLoading(false);
    }
  };

  const phoneNumbers = [
    { label: '+91 93907 52137', href: 'tel:+919390752137', icon: '📞', name: 'Groom' },
    { label: '+91 80508 19475', href: 'tel:+918050819475', icon: '💝', name: 'Bride' }
  ];

  if (submitted) {
    return (
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        id="contact" 
        className="relative py-24 lg:py-32 bg-gradient-to-br from-slate-900 via-purple-900 to-pink-900 overflow-hidden"
      >
        {/* Animated background particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-gradient-to-r from-pink-500/20 to-purple-500/20 blur-3xl"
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
                width: `${Math.random() * 400 + 200}px`,
                height: `${Math.random() * 400 + 200}px`,
              }}
            />
          ))}
        </div>

        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <motion.h2 
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="text-center text-5xl lg:text-7xl font-black mb-24 bg-gradient-to-r from-white via-pink-200 to-rose-200 bg-clip-text text-transparent drop-shadow-2xl"
          >
            Blessings Received ✨
          </motion.h2>
          
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center max-w-3xl mx-auto space-y-12"
          >
            <motion.div 
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                repeatType: "reverse"
              }}
              className="w-40 h-40 mx-auto rounded-full bg-gradient-to-r from-pink-400 via-rose-500 to-purple-500 flex items-center justify-center text-6xl shadow-2xl relative"
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-400 to-rose-500 blur-2xl opacity-50"></div>
              <span className="relative z-10">💖</span>
            </motion.div>
            
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="space-y-8"
            >
              <motion.h3 
                animate={{ 
                  textShadow: [
                    "0 0 20px rgba(244,63,94,0.3)",
                    "0 0 40px rgba(244,63,94,0.6)",
                    "0 0 20px rgba(244,63,94,0.3)"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-6xl lg:text-7xl font-black bg-gradient-to-r from-white via-pink-100 to-rose-100 bg-clip-text text-transparent px-12 py-8 rounded-3xl inline-block"
              >
                Thank You!
              </motion.h3>
              <p className="text-2xl lg:text-3xl font-light leading-relaxed text-white/95 max-w-2xl mx-auto">
                Your heartfelt blessings have been received and will be treasured forever.
                <br className="hidden lg:inline" />
                We can't wait to celebrate with you on our special day!
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="flex flex-col sm:flex-row justify-center gap-8 pt-16 border-t-4 border-white/20"
            >
              {phoneNumbers.map((phone, index) => (
                <motion.a 
                  key={index}
                  href={phone.href}
                  whileHover={{ 
                    y: -10,
                    scale: 1.05,
                    transition: { type: "spring", stiffness: 300 }
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative flex items-center justify-center gap-4 px-10 py-6 min-w-[280px] bg-white/10 backdrop-blur-2xl border-2 border-white/30 rounded-3xl font-bold text-xl text-white overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-rose-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <span className="text-3xl relative z-10">{phone.icon}</span>
                  <div className="relative z-10 text-left">
                    <span className="block text-xs text-white/70">{phone.name}</span>
                    <span className="font-mono tracking-wider">{phone.label}</span>
                  </div>
                  <motion.svg 
                    className="w-6 h-6 relative z-10"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </motion.svg>
                </motion.a>
              ))}
            </motion.div>

            {/* Floating hearts */}
            {[...Array(10)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-2xl"
                initial={{ 
                  x: Math.random() * 800 - 400,
                  y: Math.random() * 600 - 300,
                  opacity: 0.3,
                  scale: 0.5
                }}
                animate={{ 
                  y: [null, -100],
                  opacity: [0.3, 0.8, 0],
                  scale: [0.5, 1, 0.5]
                }}
                transition={{
                  duration: Math.random() * 5 + 5,
                  repeat: Infinity,
                  delay: Math.random() * 5
                }}
              >
                {i % 2 === 0 ? '💕' : '✨'}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>
    );
  }

  return (
    <section 
      ref={sectionRef}
      id="contact" 
      className="relative py-24 lg:py-32 bg-gradient-to-br from-slate-900 via-purple-900 to-pink-900 overflow-hidden"
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gradient-to-r from-pink-500/10 to-purple-500/10 blur-3xl"
            animate={{
              x: [Math.random() * 1000, Math.random() * 1000, Math.random() * 1000],
              y: [Math.random() * 1000, Math.random() * 1000, Math.random() * 1000],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: Math.random() * 20 + 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            style={{
              width: `${Math.random() * 300 + 100}px`,
              height: `${Math.random() * 300 + 100}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Decorative elements with parallax */}
      <motion.div 
        className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-br from-pink-400/20 to-rose-400/20 rounded-full blur-3xl"
        animate={{
          x: mousePosition.x * 30,
          y: mousePosition.y * 30,
        }}
        transition={{ type: "spring", stiffness: 50 }}
      />
      <motion.div 
        className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl"
        animate={{
          x: mousePosition.x * -30,
          y: mousePosition.y * -30,
        }}
        transition={{ type: "spring", stiffness: 50 }}
      />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center text-5xl lg:text-7xl font-black mb-6 bg-gradient-to-r from-white via-pink-200 to-rose-200 bg-clip-text text-transparent drop-shadow-2xl"
          style={{
            textShadow: `${mousePosition.x * 10}px ${mousePosition.y * 10}px 20px rgba(244,63,94,0.3)`,
          }}
        >
          Send Your Blessings 💌
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center text-xl lg:text-2xl text-white/80 mb-16 max-w-2xl mx-auto"
        >
          Your presence is the greatest gift, your blessings are forever cherished
        </motion.p>
        
        <motion.form 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto space-y-8" 
          onSubmit={handleSubmit} 
          noValidate
        >
          {/* Name & Phone Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div 
              className="space-y-2"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  placeholder=" "
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full px-6 py-5 text-xl rounded-2xl bg-white/10 backdrop-blur-xl border-2 transition-all duration-300 text-white peer ${
                    errors.name && touched.name 
                      ? 'border-red-400/80 bg-red-500/10' 
                      : 'border-white/20 hover:border-white/40 focus:border-pink-400'
                  }`}
                  required
                />
                <label className={`absolute left-6 transition-all duration-300 pointer-events-none ${
                  formData.name 
                    ? 'top-0 text-xs -translate-y-1/2 bg-gradient-to-br from-slate-900 via-purple-900 to-pink-900 px-2 text-pink-300'
                    : 'top-1/2 -translate-y-1/2 text-white/60 text-xl'
                }`}>
                  Full Name *
                </label>
              </div>
              <AnimatePresence>
                {errors.name && touched.name && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-red-300 text-sm font-medium px-2"
                  >
                    {errors.name}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            <motion.div 
              className="space-y-2"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="relative">
                <input
                  type="tel"
                  name="phone"
                  placeholder=" "
                  value={formData.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full px-6 py-5 text-xl rounded-2xl bg-white/10 backdrop-blur-xl border-2 transition-all duration-300 text-white peer ${
                    errors.phone && touched.phone 
                      ? 'border-red-400/80 bg-red-500/10' 
                      : 'border-white/20 hover:border-white/40 focus:border-pink-400'
                  }`}
                  required
                />
                <label className={`absolute left-6 transition-all duration-300 pointer-events-none ${
                  formData.phone 
                    ? 'top-0 text-xs -translate-y-1/2 bg-gradient-to-br from-slate-900 via-purple-900 to-pink-900 px-2 text-pink-300'
                    : 'top-1/2 -translate-y-1/2 text-white/60 text-xl'
                }`}>
                  Phone Number *
                </label>
              </div>
              <AnimatePresence>
                {errors.phone && touched.phone && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-red-300 text-sm font-medium px-2"
                  >
                    {errors.phone}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Wishes Textarea */}
          <motion.div 
            className="space-y-2"
            whileHover={{ scale: 1.01 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="relative">
              <textarea
                name="wishes"
                placeholder=" "
                rows="5"
                value={formData.wishes}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`w-full px-6 py-5 text-xl rounded-2xl bg-white/10 backdrop-blur-xl border-2 resize-none transition-all duration-300 text-white peer ${
                  errors.wishes && touched.wishes 
                    ? 'border-red-400/80 bg-red-500/10' 
                    : 'border-white/20 hover:border-white/40 focus:border-pink-400'
                }`}
                required
              />
              <label className={`absolute left-6 transition-all duration-300 pointer-events-none ${
                formData.wishes 
                  ? 'top-0 text-xs -translate-y-1/2 bg-gradient-to-br from-slate-900 via-purple-900 to-pink-900 px-2 text-pink-300'
                  : 'top-6 text-white/60 text-xl'
              }`}>
                Your Heartfelt Blessings *
              </label>
            </div>
            <AnimatePresence>
              {errors.wishes && touched.wishes && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="text-red-300 text-sm font-medium px-2"
                >
                  {errors.wishes}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Attendance Radio Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-8 bg-white/10 backdrop-blur-xl rounded-2xl border-2 border-white/20"
          >
            <label className="block text-2xl font-bold mb-6 text-white/90 text-center">
              Will you join our celebration?
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['yes', 'no'].map((value) => (
                <motion.label 
                  key={value}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className={`relative flex items-center gap-4 p-6 rounded-xl cursor-pointer overflow-hidden transition-all duration-300 ${
                    formData.attending === value
                      ? 'bg-gradient-to-r from-pink-500/30 to-rose-500/30 border-2 border-pink-400'
                      : 'bg-white/5 border-2 border-white/10 hover:border-white/30'
                  }`}
                >
                  <input
                    type="radio"
                    name="attending"
                    value={value}
                    onChange={handleChange}
                    className="w-5 h-5 text-pink-500 bg-white rounded-full border-2 border-white/30 appearance-none checked:bg-gradient-to-r checked:from-pink-500 checked:to-rose-600 checked:border-transparent"
                  />
                  <span className="text-xl font-semibold relative z-10">
                    {value === 'yes' ? 'Yes, with joy! 💕' : 'Blessings from afar 🙏'}
                  </span>
                  {formData.attending === value && (
                    <motion.div 
                      layoutId="attendingHighlight"
                      className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-rose-500/20"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </motion.label>
              ))}
            </div>
            <AnimatePresence>
              {errors.attending && touched.attending && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="text-red-300 text-sm font-medium mt-2 text-center"
                >
                  {errors.attending}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Submit Button */}
          <motion.button 
            type="submit" 
            disabled={loading}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="relative w-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 text-white py-6 px-8 rounded-2xl text-2xl font-black uppercase tracking-widest shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:y-0 flex items-center justify-center gap-4 group overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
            
            {loading ? (
              <>
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full"
                />
                <span className="relative z-10">Sending Blessings...</span>
              </>
            ) : (
              <>
                <span className="relative z-10">Send Blessings</span>
                <motion.svg 
                  className="w-8 h-8 relative z-10"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </motion.svg>
              </>
            )}
          </motion.button>

          {/* Form decoration */}
          <motion.div 
            className="flex justify-center gap-2 pt-4"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="text-2xl">💝</span>
            <span className="text-2xl">💖</span>
            <span className="text-2xl">💕</span>
          </motion.div>
        </motion.form>

        {/* Phone Numbers */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row justify-center gap-6 mt-20 pt-16 border-t-4 border-white/20"
        >
          {phoneNumbers.map((phone, index) => (
            <motion.a 
              key={index}
              href={phone.href}
              whileHover={{ 
                y: -5,
                scale: 1.03,
                transition: { type: "spring", stiffness: 400 }
              }}
              whileTap={{ scale: 0.98 }}
              className="group relative flex items-center gap-4 px-8 py-5 min-w-[240px] bg-white/10 backdrop-blur-xl border-2 border-white/20 rounded-xl text-white overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-rose-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="text-2xl relative z-10">{phone.icon}</span>
              <div className="relative z-10">
                <span className="block text-xs text-white/60">{phone.name}</span>
                <span className="font-mono tracking-wider text-lg">{phone.label}</span>
              </div>
              <motion.svg 
                className="w-5 h-5 ml-auto relative z-10"
                animate={{ x: [0, 3, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </motion.svg>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;