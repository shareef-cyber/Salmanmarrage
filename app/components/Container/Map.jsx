"use client";
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const Map = () => {
  const [userLocation, setUserLocation] = useState(null);
  const [locationStatus, setLocationStatus] = useState('idle'); // 'idle', 'loading', 'success', 'error', 'unsupported'
  const [distance, setDistance] = useState(null);
  const [duration, setDuration] = useState(null);
  const [fromLocation, setFromLocation] = useState('');
  const [showLocationInput, setShowLocationInput] = useState(false);

  // Destination coordinates (Hoskote, Bengaluru)
  const destination = {
    lat: 13.072,
    lng: 77.798,
    name: "Hoskote Grand Palace, Bengaluru",
    address: "Hoskote, Bengaluru, Karnataka 562114"
  };

  // Check if geolocation is supported
  const isGeolocationSupported = () => {
    return 'geolocation' in navigator;
  };

  // Get user's current location
  const getUserLocation = () => {
    if (!isGeolocationSupported()) {
      setLocationStatus('unsupported');
      return;
    }

    setLocationStatus('loading');
    
    navigator.geolocation.getCurrentLocation?.() || 
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const location = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };
        setUserLocation(location);
        setLocationStatus('success');
        
        // Calculate distance
        calculateDistance(
          position.coords.latitude,
          position.coords.longitude,
          destination.lat,
          destination.lng
        );

        // Reverse geocode to get location name (optional)
        reverseGeocode(location.lat, location.lng);
      },
      (error) => {
        console.log('Geolocation error:', error.code, error.message);
        
        // Handle specific error codes
        switch(error.code) {
          case 1: // PERMISSION_DENIED
            setLocationStatus('denied');
            break;
          case 2: // POSITION_UNAVAILABLE
            setLocationStatus('unavailable');
            break;
          case 3: // TIMEOUT
            setLocationStatus('timeout');
            break;
          default:
            setLocationStatus('error');
        }
        
        // Show manual input option
        setShowLocationInput(true);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  };

  // Reverse geocode to get location name (optional feature)
  const reverseGeocode = async (lat, lng) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`
      );
      const data = await response.json();
      if (data.display_name) {
        setFromLocation(data.display_name.split(',')[0]);
      }
    } catch (error) {
      console.log('Reverse geocoding failed:', error);
    }
  };

  // Calculate distance using Haversine formula
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const distance = R * c;
    
    setDistance(distance.toFixed(1));
    
    // Estimate duration (assuming average speed of 60 km/h)
    const hours = Math.floor(distance / 60);
    const minutes = Math.floor((distance % 60) / 60 * 60);
    setDuration({ hours, minutes });
  };

  // Handle manual location input
  const handleManualLocation = (e) => {
    e.preventDefault();
    const locationInput = e.target.location.value;
    
    // Open maps with the entered location as starting point
    if (locationInput) {
      window.open(
        `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(locationInput)}&destination=${encodeURIComponent(destination.address)}`,
        '_blank'
      );
    }
  };

  // Open in Google Maps with route from user location
  const openInGoogleMaps = () => {
    if (userLocation) {
      window.open(
        `https://www.google.com/maps/dir/${userLocation.lat},${userLocation.lng}/${destination.lat},${destination.lng}`,
        '_blank'
      );
    } else {
      window.open(
        `https://www.google.com/maps/search/?api=1&query=${destination.lat},${destination.lng}`,
        '_blank'
      );
    }
  };

  // Open in other navigation apps
  const openInWaze = () => {
    if (userLocation) {
      window.open(
        `https://www.waze.com/ul?ll=${destination.lat},${destination.lng}&navigate=yes&from=${userLocation.lat},${userLocation.lng}`,
        '_blank'
      );
    } else {
      window.open(
        `https://www.waze.com/ul?ll=${destination.lat},${destination.lng}&navigate=yes`,
        '_blank'
      );
    }
  };

  const openInAppleMaps = () => {
    if (userLocation) {
      window.open(
        `maps://?daddr=${destination.lat},${destination.lng}&saddr=${userLocation.lat},${userLocation.lng}`,
        '_blank'
      );
    } else {
      window.open(
        `https://maps.apple.com/?daddr=${destination.lat},${destination.lng}`,
        '_blank'
      );
    }
  };

  useEffect(() => {
    // Check if geolocation is supported but don't auto-get to avoid permission prompt
    if (!isGeolocationSupported()) {
      setLocationStatus('unsupported');
      setShowLocationInput(true);
    }
  }, []);

  return (
    <section id="map" className="relative py-24 lg:py-32 bg-white overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center text-4xl lg:text-6xl font-black mb-6 bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 bg-clip-text text-transparent drop-shadow-lg"
        >
          Wedding Venue
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-xl text-gray-600 mb-16 max-w-2xl mx-auto"
        >
          Find your way to celebrate with us! 🗺️
        </motion.p>
        
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Column - Venue Info & Route Details */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h3 className="text-3xl lg:text-4xl font-black text-pink-600 leading-tight">
                Your Journey to Celebration
              </h3>
              <p className="text-xl text-gray-600 leading-relaxed">
                From your location to Hoskote, Bengaluru
              </p>
            </div>
            
            {/* Location Status */}
            <AnimatePresence mode="wait">
              {locationStatus === 'idle' && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-blue-50 p-6 rounded-3xl"
                >
                  <p className="text-blue-600 mb-4">Get personalized route from your location</p>
                  <button
                    onClick={getUserLocation}
                    className="bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition-all duration-300 hover:-translate-y-1 shadow-lg"
                  >
                    📍 Enable Location Access
                  </button>
                </motion.div>
              )}

              {locationStatus === 'loading' && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-blue-50 p-6 rounded-3xl"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-blue-600 font-medium">Getting your location...</p>
                  </div>
                </motion.div>
              )}

              {locationStatus === 'success' && userLocation && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-green-50 p-6 rounded-3xl"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">📍</span>
                    <p className="text-green-700 font-medium">
                      {fromLocation ? `Location detected: ${fromLocation}` : 'Location detected!'}
                    </p>
                  </div>
                  {distance && (
                    <div className="space-y-2">
                      <p className="text-gray-700">
                        Distance: <span className="font-bold text-pink-600">{distance} km</span>
                      </p>
                      {duration && (
                        <p className="text-gray-700">
                          Estimated drive: <span className="font-bold text-pink-600">
                            {duration.hours > 0 ? `${duration.hours}h ` : ''}
                            {duration.minutes > 0 ? `${duration.minutes}min` : ''}
                          </span>
                        </p>
                      )}
                    </div>
                  )}
                </motion.div>
              )}

              {(locationStatus === 'error' || locationStatus === 'denied' || locationStatus === 'unavailable' || locationStatus === 'timeout' || locationStatus === 'unsupported') && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-amber-50 p-6 rounded-3xl"
                >
                  <p className="text-amber-700 mb-3">
                    {locationStatus === 'denied' && '⚠️ Location access was denied'}
                    {locationStatus === 'unavailable' && '⚠️ Location information is unavailable'}
                    {locationStatus === 'timeout' && '⚠️ Location request timed out'}
                    {locationStatus === 'unsupported' && '⚠️ Geolocation is not supported by your browser'}
                    {locationStatus === 'error' && '⚠️ Could not get your location'}
                  </p>
                  
                  <button 
                    onClick={getUserLocation}
                    className="text-amber-600 underline font-medium mb-4 block"
                  >
                    Try again
                  </button>

                  {/* Manual location input */}
                  <form onSubmit={handleManualLocation} className="space-y-3">
                    <input
                      type="text"
                      name="location"
                      placeholder="Enter your city or location"
                      className="w-full px-4 py-3 rounded-full border border-amber-200 focus:outline-none focus:ring-2 focus:ring-amber-300"
                    />
                    <button
                      type="submit"
                      className="w-full bg-amber-600 text-white px-4 py-3 rounded-full font-semibold hover:bg-amber-700 transition-all duration-300"
                    >
                      Get Directions
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Venue Details Cards */}
            <div className="space-y-4">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="flex items-start gap-6 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl hover:-translate-x-2 hover:shadow-xl transition-all duration-300 shadow-lg"
              >
                <span className="text-3xl mt-1 flex-shrink-0">🏰</span>
                <div>
                  <h4 className="text-xl font-bold text-gray-800 mb-1">Hoskote Grand Palace</h4>
                  <p className="text-gray-600">{destination.address}</p>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-start gap-6 p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-3xl hover:-translate-x-2 hover:shadow-xl transition-all duration-300 shadow-lg"
              >
                <span className="text-3xl mt-1 flex-shrink-0">📅</span>
                <div>
                  <h4 className="text-xl font-bold text-gray-800 mb-1">Tuesday, June 10, 2026</h4>
                  <p className="text-gray-600">7:00 PM Onwards</p>
                </div>
              </motion.div>
            </div>

            {/* Navigation Options */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-4"
            >
              <h4 className="text-2xl font-bold text-gray-800">Navigate with:</h4>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={openInGoogleMaps}
                  className="flex items-center gap-3 px-6 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 hover:-translate-y-1 transition-all duration-300 shadow-lg"
                >
                  <span>📍</span> Google Maps
                </button>
                <button
                  onClick={openInWaze}
                  className="flex items-center gap-3 px-6 py-3 bg-blue-500 text-white rounded-full font-semibold hover:bg-blue-600 hover:-translate-y-1 transition-all duration-300 shadow-lg"
                >
                  <span>🗺️</span> Waze
                </button>
                <button
                  onClick={openInAppleMaps}
                  className="flex items-center gap-3 px-6 py-3 bg-gray-800 text-white rounded-full font-semibold hover:bg-gray-900 hover:-translate-y-1 transition-all duration-300 shadow-lg"
                >
                  <span>📱</span> Apple Maps
                </button>
              </div>
            </motion.div>

            {/* Quick Directions Button */}
            <motion.a 
              href={`https://www.google.com/maps/search/?api=1&query=${destination.lat},${destination.lng}`}
              target="_blank"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="inline-block w-full text-center bg-gradient-to-r from-pink-500 to-rose-600 text-white px-10 py-5 rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl hover:-translate-y-2 transition-all duration-300 hover:scale-105"
            >
              🚗 View on Google Maps
            </motion.a>
          </motion.div>
          
          {/* Right Column - Map */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-2">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.123456789!2d77.795!3d13.072!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1e2b8b4b4b4b%3A0x4b4b4b4b4b4b4b4b!2sHoskote%2C%20Bengaluru!5e0!3m2!1sen!2sin!4v1234567890!5m2!1sen!2sin"
                width="100%"
                height="450"
                className="w-full h-96 lg:h-[450px]"
                style={{border:0}}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Map;