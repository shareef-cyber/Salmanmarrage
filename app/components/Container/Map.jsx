// components/Container/Map.jsx

const Map = () => {
  return (
    <section id="map" className="py-24 lg:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-center text-4xl lg:text-6xl font-black mb-20 bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 bg-clip-text text-transparent drop-shadow-lg">
          Wedding Venue
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="space-y-8">
            <h3 className="text-3xl lg:text-4xl font-black text-pink-600 mb-6 leading-tight">
              From Chennai to Hoskote, Bengaluru
            </h3>
            <p className="text-xl text-gray-600 leading-relaxed">
              Your beautiful journey to celebrate our love!
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-6 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl hover:-translate-x-4 transition-all duration-300 shadow-lg hover:shadow-xl">
                <span className="text-3xl mt-1 flex-shrink-0">📍</span>
                <div>
                  <h4 className="text-xl font-bold text-gray-800 mb-1">Hoskote Grand Palace</h4>
                  <p className="text-gray-600">Bengaluru, Karnataka</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6 p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-3xl hover:-translate-x-4 transition-all duration-300 shadow-lg hover:shadow-xl">
                <span className="text-3xl mt-1 flex-shrink-0">📅</span>
                <div>
                  <h4 className="text-xl font-bold text-gray-800 mb-1">Tuesday, June 10, 2026</h4>
                  <p className="text-gray-600">7:00 PM Onwards</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6 p-6 bg-gradient-to-r from-orange-50 to-amber-50 rounded-3xl hover:-translate-x-4 transition-all duration-300 shadow-lg hover:shadow-xl">
                <span className="text-3xl mt-1 flex-shrink-0">🚗</span>
                <div>
                  <h4 className="text-xl font-bold text-gray-800 mb-1">Distance</h4>
                  <p className="text-gray-600">~350 km | 6-7 hours drive</p>
                </div>
              </div>
            </div>
            
            <a 
              href="https://maps.google.com/?q=hoskote+bengaluru" 
              target="_blank" 
              className="inline-block bg-gradient-to-r from-pink-500 to-rose-600 text-white px-10 py-5 rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl hover:-translate-y-2 transition-all duration-300 hover:scale-105"
            >
              Get Directions →
            </a>
          </div>
          
          <div className="rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-2">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15561.943!2d77.795!3d13.067!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1894%3A0x4b4b4b4b4b4b4b4b!2sHoskote%2C%20Bengaluru!5e0!3m2!1sen!2sin!4v1690000000000!5m2!1sen!2sin"
              width="100%"
              height="450"
              className="w-full h-96 lg:h-[450px]"
              style={{border:0}}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Map;
