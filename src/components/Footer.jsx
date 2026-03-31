'use client';

import { FiExternalLink, FiChevronRight, FiMail, FiShield, FiArrowRight, FiCreditCard } from 'react-icons/fi';
import { BsShieldCheck } from 'react-icons/bs';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] text-gray-300 relative overflow-hidden border-t border-red-900/30 w-full">
      
      <div className="absolute top-0 left-[-10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-red-600/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none animate-pulse" style={{ animationDuration: '4s' }}></div>
      <div className="absolute bottom-0 right-[-5%] w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-rose-600/10 rounded-full blur-[80px] md:blur-[100px] pointer-events-none animate-pulse" style={{ animationDuration: '6s', animationDelay: '2s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-20 lg:pt-24 pb-8 relative z-10 w-full">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16 md:mb-20 w-full">
          
          <div className="lg:col-span-5 flex flex-col items-start lg:pr-10 w-full">
            <a href="/" className="inline-block mb-6 md:mb-8 group">
              <div className="relative">
                <div className="absolute -inset-4 bg-red-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <img 
                  src="/logo.svg" 
                  alt="RedotPay Deals Logo" 
                  className="h-10 md:h-12 w-auto brightness-0 invert relative z-10 transform transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </a>
            <p className="text-gray-400 leading-relaxed mb-8 md:mb-10 text-sm md:text-base font-medium max-w-md">
              Your trusted source for RedotPay promo codes, crypto card deals, and comprehensive guides. Get the best value on your cryptocurrency payment cards in {currentYear}.
            </p>
            <a
              href="https://url.hk/i/en/kzfx8"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center w-full sm:w-auto px-6 md:px-8 py-4 bg-gradient-to-r from-red-600 to-rose-600 text-white rounded-xl sm:rounded-2xl font-bold text-sm md:text-base overflow-hidden transition-all duration-300 shadow-[0_0_20px_rgba(220,38,38,0.2)] hover:shadow-[0_0_30px_rgba(220,38,38,0.4)] hover:-translate-y-1"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
              <span className="relative z-10 flex items-center space-x-2">
                <span>Official RedotPay Website</span>
                <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </a>
          </div>

          <div className="lg:col-span-3 md:col-span-1 w-full flex flex-col">
            <h3 className="text-white font-bold text-lg md:text-xl mb-6 md:mb-8 flex items-center space-x-3">
              <span className="w-1.5 h-6 bg-gradient-to-b from-red-500 to-rose-600 rounded-full shadow-[0_0_10px_rgba(220,38,38,0.5)]"></span>
              <span>Quick Links</span>
            </h3>
            <ul className="space-y-4 w-full">
              {['Promo Codes', 'Card Plans', 'User Reviews'].map((item, idx) => (
                <li key={idx} className="w-full">
                  <a href={`#${item.toLowerCase().replace(' ', '-')}`} className="group flex items-center text-gray-400 hover:text-white transition-colors duration-300 w-fit">
                    <span className="bg-white/5 border border-white/10 p-1.5 rounded-lg mr-4 group-hover:bg-red-500/20 group-hover:border-red-500/30 transition-all duration-300">
                      <FiChevronRight className="w-4 h-4 text-red-500 transform group-hover:translate-x-0.5 transition-transform" />
                    </span>
                    <span className="text-sm md:text-base transform group-hover:translate-x-1 transition-transform duration-300">{item}</span>
                  </a>
                </li>
              ))}
              <li className="w-full pt-2">
                <a href="https://url.hk/i/en/kzfx8" target="_blank" rel="noopener noreferrer" className="group flex items-center text-red-400 hover:text-red-300 transition-colors duration-300 font-medium w-fit">
                  <span className="bg-red-500/10 border border-red-500/20 p-1.5 rounded-lg mr-4 group-hover:bg-red-500/20 transition-all duration-300">
                    <FiExternalLink className="w-4 h-4 text-red-500 transform group-hover:scale-110 transition-transform" />
                  </span>
                  <span className="text-sm md:text-base border-b border-transparent group-hover:border-red-400 transition-colors pb-0.5">Official Site</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 md:col-span-2 w-full flex flex-col">
            <h3 className="text-white font-bold text-lg md:text-xl mb-6 md:mb-8 flex items-center space-x-3">
              <span className="w-1.5 h-6 bg-gradient-to-b from-red-500 to-rose-600 rounded-full shadow-[0_0_10px_rgba(220,38,38,0.5)]"></span>
              <span>Features & Security</span>
            </h3>
            
            <div className="flex flex-wrap gap-3 mb-8 w-full">
              {['Virtual Card', 'Physical Card', 'Apple Pay', 'Google Pay'].map((feature, idx) => (
                <div key={idx} className="flex items-center space-x-2 bg-white/5 border border-white/10 hover:border-red-500/50 hover:bg-white/10 text-gray-300 px-3 md:px-4 py-2 rounded-xl transition-all duration-300 cursor-default text-xs md:text-sm group">
                  <FiCreditCard className="w-4 h-4 text-gray-500 group-hover:text-red-400 transition-colors" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
            
            <div className="relative group w-full rounded-2xl">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-red-600 to-rose-600 rounded-2xl blur opacity-20 group-hover:opacity-60 transition duration-500"></div>
              <div className="relative bg-gradient-to-br from-gray-900 to-[#0a0a0a] p-5 md:p-6 rounded-2xl border border-gray-800 group-hover:border-red-900/50 flex items-start space-x-4 transition-all duration-300">
                <div className="bg-green-500/10 border border-green-500/20 p-3 rounded-xl group-hover:bg-green-500/20 transition-colors flex-shrink-0">
                  <BsShieldCheck className="w-6 h-6 text-green-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-bold text-base md:text-lg mb-1 group-hover:text-red-50 transition-colors">100% Secure Platform</p>
                  <p className="text-sm text-gray-400 leading-relaxed">All referral links are verified, ensuring safe and direct transactions.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 w-full">
          
          <a href="mailto:redotpay@visernic.com" className="group flex items-center space-x-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-red-500/40 py-3 px-6 rounded-full transition-all duration-300 w-full md:w-auto justify-center shadow-sm hover:shadow-[0_0_15px_rgba(220,38,38,0.15)]">
            <FiMail className="w-5 h-5 text-gray-400 group-hover:text-red-400 transition-colors" />
            <span className="text-gray-400 text-sm font-medium">Support:</span>
            <span className="text-white font-semibold text-sm">redotpay@visernic.com</span>
          </a>
          
          <div className="flex items-center space-x-2 text-gray-500 text-sm font-medium text-center md:text-right w-full md:w-auto justify-center">
            <FiShield className="w-4 h-4 opacity-50 hidden sm:block" />
            <p>&copy; {currentYear} RedotPay. <span className="hidden sm:inline">All rights reserved.</span></p>
          </div>
          
        </div>
      </div>
    </footer>
  );
}