// Footer.jsx

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-xl font-semibold mb-4 opacity-90">
          &copy; 2026 K Salman Khan & Aisha. Made with 💖
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-6 text-lg opacity-75">
          <a href="tel:+919390752137" className="hover:text-pink-400 transition-colors duration-300 font-semibold">
            📞 Contact
          </a>
          <span className="hidden sm:inline">|</span>
          <a href="#contact" className="hover:text-pink-400 transition-colors duration-300 font-semibold">
            khankshareef@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
