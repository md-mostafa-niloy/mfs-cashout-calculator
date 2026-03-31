'use client';

import { FiArrowRight, FiShield, FiZap, FiGlobe, FiGift } from 'react-icons/fi';

export default function Hero() {
  const currentYear = new Date().getFullYear();

  return (
    <section className="relative pt-28 sm:pt-32 md:pt-40 pb-16 sm:pb-24 lg:pb-32 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden w-full min-h-[90vh] flex flex-col justify-center">
      
      {/* Dynamic Background Elements - Auto adjusting blurs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[300px] sm:w-[400px] lg:w-[600px] h-[300px] sm:h-[400px] lg:h-[600px] bg-red-100/60 rounded-full blur-[80px] sm:blur-[120px] mix-blend-multiply animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[300px] sm:w-[400px] lg:w-[600px] h-[300px] sm:h-[400px] lg:h-[600px] bg-rose-100/60 rounded-full blur-[80px] sm:blur-[120px] mix-blend-multiply animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <div className="text-center max-w-5xl mx-auto w-full flex flex-col items-center">
          
          {/* Animated Badge */}
          <div className="inline-flex items-center space-x-2 bg-red-50 text-red-700 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold mb-8 shadow-sm border border-red-100 transform transition-transform hover:scale-105">
            <span className="relative flex h-3 w-3 flex-shrink-0 items-center justify-center">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
            </span>
            <span className="truncate whitespace-nowrap">{currentYear} Exclusive RedotPay Deals</span>
          </div>

          {/* 2-Line Short & Beautiful Headline */}
          <h1 className="text-4xl sm:text-4xl md:text-5xl lg:text-7xl font-extrabold text-gray-900 mb-6 leading-[1.15] tracking-tight w-full">
            Premium Crypto Cards & <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-rose-500 pb-2 inline-block">
              Exclusive Promo Codes
            </span>
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-10 sm:mb-14 leading-relaxed max-w-2xl mx-auto font-medium w-full">
            Bridge your digital assets with everyday spending. Claim your instant sign-up bonuses and special discounts today.
          </p>

          {/* Auto-sizing Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center mb-16 sm:mb-24 w-full max-w-md sm:max-w-2xl mx-auto">
            <a
              href="#promo-codes"
              className="group relative w-full sm:w-auto flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-red-600 to-rose-600 text-white px-8 py-4 sm:py-5 rounded-2xl font-bold text-base sm:text-lg shadow-[0_10px_25px_rgba(220,38,38,0.3)] hover:shadow-[0_15px_35px_rgba(220,38,38,0.4)] hover:-translate-y-1 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
              <FiGift className="w-5 h-5 relative z-10 flex-shrink-0" />
              <span className="relative z-10 truncate">Claim Promo Code</span>
            </a>
            
            <a
              href="#tutorial"
              className="group w-full sm:w-auto flex-1 flex items-center justify-center space-x-2 bg-white text-gray-900 px-8 py-4 sm:py-5 rounded-2xl font-bold text-base sm:text-lg border-2 border-gray-100 hover:border-red-200 hover:bg-gray-50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <span className="truncate">How It Works</span>
              <FiArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform flex-shrink-0 text-red-600" />
            </a>
          </div>

          {/* Auto Sizing Equal Grid Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 w-full max-w-6xl mx-auto auto-rows-fr">
            
            {/* Grid Item 1 */}
            <div className="flex flex-col items-center text-center p-6 sm:p-8 bg-white/60 backdrop-blur-xl rounded-3xl border border-gray-100 hover:border-red-100 shadow-lg hover:shadow-2xl hover:shadow-red-900/10 transition-all duration-300 group h-full">
              <div className="bg-gradient-to-br from-red-50 to-rose-100 p-4 rounded-2xl group-hover:scale-110 transition-transform duration-300 mb-5 shadow-inner">
                <FiShield className="w-7 sm:w-8 h-7 sm:h-8 text-red-600" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">Secure & Licensed</h3>
              <p className="text-sm sm:text-base text-gray-500 font-medium">Bank-grade security for all your crypto transactions globally.</p>
            </div>
            
            {/* Grid Item 2 */}
            <div className="flex flex-col items-center text-center p-6 sm:p-8 bg-white/60 backdrop-blur-xl rounded-3xl border border-gray-100 hover:border-red-100 shadow-lg hover:shadow-2xl hover:shadow-red-900/10 transition-all duration-300 group h-full">
              <div className="bg-gradient-to-br from-red-50 to-rose-100 p-4 rounded-2xl group-hover:scale-110 transition-transform duration-300 mb-5 shadow-inner">
                <FiZap className="w-7 sm:w-8 h-7 sm:h-8 text-red-600" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">Instant Conversion</h3>
              <p className="text-sm sm:text-base text-gray-500 font-medium">Convert your crypto to fiat instantly with zero delays.</p>
            </div>
            
            {/* Grid Item 3 */}
            <div className="flex flex-col items-center text-center p-6 sm:p-8 bg-white/60 backdrop-blur-xl rounded-3xl border border-gray-100 hover:border-red-100 shadow-lg hover:shadow-2xl hover:shadow-red-900/10 transition-all duration-300 group h-full">
              <div className="bg-gradient-to-br from-red-50 to-rose-100 p-4 rounded-2xl group-hover:scale-110 transition-transform duration-300 mb-5 shadow-inner">
                <FiGlobe className="w-7 sm:w-8 h-7 sm:h-8 text-red-600" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">Global Acceptance</h3>
              <p className="text-sm sm:text-base text-gray-500 font-medium">Use your card anywhere in the world seamlessly.</p>
            </div>

          </div>
          
        </div>
      </div>
    </section>
  );
}