"use client";
import { useState } from 'react';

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

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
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
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSubmitted(true);
      setLoading(false);
    }
  };

  const phoneNumbers = [
    { label: '+91 93907 52137', href: 'tel:+919390752137', icon: '📞' },
    { label: '+91 80508 19475', href: 'tel:+918050819475', icon: '📱' }
  ];

  if (submitted) {
    return (
      <section id="contact" className="py-24 lg:py-32 bg-gradient-to-br from-slate-900 via-purple-900 to-pink-900">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-center text-5xl lg:text-7xl font-black mb-24 bg-gradient-to-r from-white to-pink-200 bg-clip-text text-transparent drop-shadow-2xl">
            Blessings Received ✨
          </h2>
          
          <div className="text-center max-w-3xl mx-auto space-y-12">
            <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-pink-400 to-rose-500 flex items-center justify-center text-5xl shadow-2xl animate-bounce">
              💖
            </div>
            <div className="space-y-6">
              <h3 className="text-5xl lg:text-6xl font-black bg-gradient-to-r from-white to-pink-100 bg-clip-text text-transparent px-12 py-8 rounded-3xl inline-block shadow-2xl backdrop-blur-xl">
                Thank You!
              </h3>
              <p className="text-2xl lg:text-3xl font-light leading-relaxed text-white/95 max-w-2xl mx-auto">
                Your heartfelt blessings have been received. 
                <br className="hidden lg:inline" />
                We can't wait to celebrate with you on our special day!
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-center gap-8 pt-16 border-t-4 border-white/20">
              {phoneNumbers.map((phone, index) => (
                <a 
                  key={index}
                  href={phone.href}
                  className="group flex items-center justify-center gap-4 px-10 py-6 min-w-[260px] bg-white/10 backdrop-blur-2xl border-2 border-white/30 rounded-3xl font-bold text-xl text-white hover:bg-white/20 hover:shadow-3xl hover:-translate-y-3 hover:scale-[1.03] transition-all duration-500 shadow-2xl"
                >
                  <span className="text-3xl">{phone.icon}</span>
                  <span className="font-mono tracking-wider">{phone.label}</span>
                  <svg className="w-6 h-6 group-hover:translate-x-2 transition-all duration-300 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-24 lg:py-32 bg-gradient-to-br from-slate-900 via-purple-900 to-pink-900">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-center text-5xl lg:text-7xl font-black mb-24 bg-gradient-to-r from-white to-pink-200 bg-clip-text text-transparent drop-shadow-2xl">
          Send Your Blessings 💌
        </h2>
        
        <form className="max-w-2xl mx-auto space-y-10" onSubmit={handleSubmit} noValidate>
          {/* Name & Phone Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-3">
              <input
                type="text"
                name="name"
                placeholder="Full Name *"
                value={formData.name}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`w-full px-8 py-6 lg:py-7 text-xl lg:text-2xl rounded-3xl bg-white/10 backdrop-blur-2xl border-2 font-semibold transition-all duration-500 shadow-2xl hover:shadow-3xl focus:outline-none focus:shadow-white/20 focus:-translate-y-1 hover:-translate-y-0.5 text-white placeholder-white/70 ${
                  errors.name && touched.name 
                    ? 'border-red-400/80 bg-red-500/10 shadow-red-500/30' 
                    : 'border-white/30 hover:border-white/50 focus:border-pink-400/70'
                }`}
                required
              />
              {errors.name && touched.name && (
                <div className="h-8 flex items-center text-lg font-semibold text-red-300 pl-2 animate-pulse">
                  {errors.name}
                </div>
              )}
            </div>

            <div className="space-y-3">
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number *"
                value={formData.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`w-full px-8 py-6 lg:py-7 text-xl lg:text-2xl rounded-3xl bg-white/10 backdrop-blur-2xl border-2 font-semibold transition-all duration-500 shadow-2xl hover:shadow-3xl focus:outline-none focus:shadow-white/20 focus:-translate-y-1 hover:-translate-y-0.5 text-white placeholder-white/70 ${
                  errors.phone && touched.phone 
                    ? 'border-red-400/80 bg-red-500/10 shadow-red-500/30' 
                    : 'border-white/30 hover:border-white/50 focus:border-pink-400/70'
                }`}
                required
              />
              {errors.phone && touched.phone && (
                <div className="h-8 flex items-center text-lg font-semibold text-red-300 pl-2 animate-pulse">
                  {errors.phone}
                </div>
              )}
            </div>
          </div>

          {/* Wishes Textarea */}
          <div className="space-y-3">
            <textarea
              name="wishes"
              placeholder="Your Heartfelt Blessings & Wishes *"
              rows="7"
              value={formData.wishes}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full px-8 py-6 lg:py-7 text-xl lg:text-2xl rounded-3xl bg-white/10 backdrop-blur-2xl border-2 resize-vertical font-semibold transition-all duration-500 shadow-2xl hover:shadow-3xl focus:outline-none focus:shadow-white/20 focus:-translate-y-1 hover:-translate-y-0.5 text-white placeholder-white/70 min-h-[180px] ${
                errors.wishes && touched.wishes 
                  ? 'border-red-400/80 bg-red-500/10 shadow-red-500/30' 
                  : 'border-white/30 hover:border-white/50 focus:border-pink-400/70'
              }`}
              required
            />
            {errors.wishes && touched.wishes && (
              <div className="h-8 flex items-center text-lg font-semibold text-red-300 pl-2 animate-pulse">
                {errors.wishes}
              </div>
            )}
          </div>

          {/* Attendance Radio Buttons */}
          <div className="p-10 lg:p-12 bg-white/10 backdrop-blur-2xl rounded-3xl border-2 border-white/20 shadow-2xl hover:shadow-3xl transition-all duration-500">
            <label className="block text-2xl lg:text-3xl font-black mb-10 text-white/95 tracking-wide text-center">
              Will you join our celebration?
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="group flex items-center gap-6 p-8 bg-white/20 backdrop-blur-xl rounded-3xl cursor-pointer hover:bg-white/30 hover:shadow-3xl hover:-translate-y-2 hover:border-white/50 transition-all duration-500 border-2 border-white/30 relative overflow-hidden">
                <input
                  type="radio"
                  name="attending"
                  value="yes"
                  onChange={handleChange}
                  className="w-8 h-8 text-pink-500 bg-white rounded-full border-4 border-white/50 appearance-none checked:bg-gradient-to-r checked:from-pink-500 checked:to-rose-600 checked:border-transparent focus:ring-4 focus:ring-pink-300 transform scale-125 transition-all duration-300 hover:scale-150 peer"
                />
                <span className="text-2xl font-bold relative z-10 peer-checked:text-white drop-shadow-lg">
                  Yes, with joy! 💕
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500/30 to-rose-600/30 -skew-x-12 transform scale-x-0 group-hover:scale-x-100 peer-checked:scale-x-100 transition-transform duration-700 origin-left blur-sm"></div>
              </label>

              <label className="group flex items-center gap-6 p-8 bg-white/20 backdrop-blur-xl rounded-3xl cursor-pointer hover:bg-white/30 hover:shadow-3xl hover:-translate-y-2 hover:border-white/50 transition-all duration-500 border-2 border-white/30 relative overflow-hidden">
                <input
                  type="radio"
                  name="attending"
                  value="no"
                  onChange={handleChange}
                  className="w-8 h-8 text-pink-500 bg-white rounded-full border-4 border-white/50 appearance-none checked:bg-gradient-to-r checked:from-pink-500 checked:to-rose-600 checked:border-transparent focus:ring-4 focus:ring-pink-300 transform scale-125 transition-all duration-300 hover:scale-150 peer"
                />
                <span className="text-2xl font-bold relative z-10 peer-checked:text-white drop-shadow-lg">
                  Blessings from afar 🙏
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500/30 to-rose-600/30 -skew-x-12 transform scale-x-0 group-hover:scale-x-100 peer-checked:scale-x-100 transition-transform duration-700 origin-left blur-sm"></div>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            disabled={loading || Object.keys(errors).length > 0}
            className="w-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 hover:from-pink-600 hover:via-rose-600 hover:to-pink-700 text-white py-10 px-16 rounded-3xl text-3xl font-black uppercase tracking-widest shadow-3xl hover:shadow-4xl hover:-translate-y-4 disabled:opacity-50 disabled:cursor-not-allowed disabled:translate-y-0 disabled:shadow-2xl flex items-center justify-center gap-6 group transition-all duration-700 overflow-hidden relative border-2 border-white/20 backdrop-blur-xl"
          >
            {loading ? (
              <>
                <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-3xl animate-spin"></div>
                <span className="tracking-widest font-black">Sending Blessings...</span>
              </>
            ) : (
              <>
                Send Blessings 💌
                <svg className="w-8 h-8 group-hover:translate-x-4 transition-all duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </>
            )}
          </button>
        </form>

        {/* Phone Numbers */}
        <div className="flex flex-col sm:flex-row justify-center gap-8 sm:gap-12 mt-24 pt-20 border-t-4 border-white/20">
          {phoneNumbers.map((phone, index) => (
            <a 
              key={index}
              href={phone.href}
              className="group flex items-center gap-4 px-10 py-6 min-w-[260px] bg-white/10 backdrop-blur-2xl border-2 border-white/30 rounded-3xl font-bold text-xl text-white hover:bg-white/20 hover:shadow-4xl hover:-translate-y-3 hover:scale-[1.05] transition-all duration-500 shadow-2xl hover:border-white/50"
            >
              <span className="text-3xl">{phone.icon}</span>
              <span className="font-mono tracking-wider text-lg">{phone.label}</span>
              <svg className="w-6 h-6 group-hover:translate-x-2 transition-all duration-400 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
