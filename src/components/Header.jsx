'use client';

import { useState, useEffect } from 'react';
import { FiMenu, FiX, FiArrowRight } from 'react-icons/fi';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Promo Codes', href: '#promo-codes' },
    { name: 'Tutorial', href: '#tutorial' },
    { name: 'Card Plans', href: '#cards' },
    { name: 'Reviews', href: '#reviews' }
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full ${
        scrolled 
          ? 'bg-white/90 backdrop-blur-xl shadow-md border-b border-gray-200/50 py-1' 
          : 'bg-white/50 backdrop-blur-md border-b border-transparent py-2'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative">
        <div className="flex justify-between items-center h-16 w-full">
          
          <div className="flex items-center flex-shrink-0">
            <a href="/" className="block group">
              <img 
                src="/logo.svg" 
                alt="Brand Logo" 
                className="h-8 sm:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </a>
          </div>

          <nav className="hidden md:flex items-center space-x-8 min-w-0 flex-1 justify-center">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href} 
                className="relative text-gray-700 hover:text-red-600 font-semibold text-sm transition-colors duration-300 group py-2"
              >
                {link.name}
                <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-red-600 group-hover:w-full group-hover:left-0 transition-all duration-300 ease-out rounded-full"></span>
              </a>
            ))}
          </nav>

          <div className="flex items-center space-x-4 flex-shrink-0 z-50">
            <a
              href="https://url.hk/i/en/kzfx8"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white px-6 py-2.5 rounded-full font-bold text-sm shadow-[0_4px_12px_rgba(220,38,38,0.25)] hover:shadow-[0_6px_20px_rgba(220,38,38,0.4)] transition-all duration-300 hover:-translate-y-0.5 group"
            >
              <span>Get Started</span>
              <FiArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden relative p-2 rounded-xl text-gray-700 bg-gray-100/50 border border-gray-200/50 hover:bg-red-50 hover:text-red-600 hover:border-red-100 transition-colors focus:outline-none flex-shrink-0"
              aria-label="Toggle menu"
            >
              <div className="relative w-6 h-6 flex items-center justify-center">
                <FiMenu className={`absolute w-6 h-6 transition-all duration-300 transform ${mobileMenuOpen ? 'rotate-90 opacity-0 scale-50' : 'rotate-0 opacity-100 scale-100'}`} />
                <FiX className={`absolute w-6 h-6 transition-all duration-300 transform ${mobileMenuOpen ? 'rotate-0 opacity-100 scale-100' : '-rotate-90 opacity-0 scale-50'}`} />
              </div>
            </button>
          </div>
        </div>
      </div>

      <div 
        className={`md:hidden absolute top-full left-0 right-0 bg-white shadow-2xl overflow-hidden transition-all duration-400 ease-in-out border-t border-gray-100 ${
          mobileMenuOpen ? "max-h-[500px] opacity-100 visible" : "max-h-0 opacity-0 invisible"
        }`}
      >
        <nav className="flex flex-col px-4 py-6 space-y-3 bg-white w-full">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block px-4 py-3 text-gray-700 font-bold hover:text-red-600 bg-gray-50 hover:bg-red-50 rounded-xl transition-colors border border-transparent hover:border-red-100"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          
          <div className="pt-4 pb-2">
            <a
              href="https://url.hk/i/en/kzfx8"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2 w-full bg-gradient-to-r from-red-600 to-rose-600 text-white px-6 py-4 rounded-xl font-bold shadow-lg shadow-red-600/20 active:scale-95 transition-transform"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>Get Started</span>
              <FiArrowRight className="w-5 h-5" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}