'use client';

import { useState } from 'react';
import { FiCopy, FiCheck, FiGift, FiExternalLink, FiTag, FiShield, FiCreditCard, FiDollarSign } from 'react-icons/fi';

export default function PromoCodeSection() {
  const [copiedCode, setCopiedCode] = useState(null);
  const currentYear = new Date().getFullYear();

  const copyToClipboard = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <section id="promo-codes" className="py-12 md:py-20 px-4 md:px-8 bg-gradient-to-br from-red-600 via-rose-600 to-red-800 relative overflow-hidden w-full">
      
      {/* 2D Background Accents (No blur, flat circles) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[5%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-white/5"></div>
        <div className="absolute -bottom-[10%] -right-[5%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-orange-500/10"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        
        {/* Header Section */}
        <div className="text-center mb-10 md:mb-16 w-full flex flex-col items-center">
          <div className="inline-flex items-center space-x-2 bg-white/10 border border-white/20 text-white px-4 py-1.5 md:py-2 rounded-full text-xs md:text-sm font-semibold mb-4 md:mb-6">
            <FiGift className="w-4 h-4 text-orange-300 flex-shrink-0" />
            <span>Exclusive {currentYear} Offers</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-4 tracking-tight">
            Claim Your <span className="text-orange-300">$10 USD</span> Bonus
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-red-100 max-w-2xl mx-auto font-medium">
            Use our exclusive RedotPay promo code to get instant sign-up bonuses and discounts on your crypto cards.
          </p>
        </div>

        {/* 2D Grid Layout (Equal Heights) */}
        <div className="grid lg:grid-cols-5 gap-6 md:gap-8 max-w-6xl mx-auto mb-12 md:mb-16 items-stretch w-full">
          
          {/* Left Column: Promo Code Box */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 md:p-8 border-2 border-transparent hover:border-orange-300 transition-colors duration-300 flex flex-col h-full w-full relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-red-50 rounded-bl-full -z-10"></div>
            
            <div className="w-full flex-1 flex flex-col justify-center">
              <div className="mb-6 md:mb-8">
                <div className="inline-flex items-center space-x-1.5 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold mb-4 uppercase tracking-wide border border-green-200">
                  <FiTag className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>Active Verified Code</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Official Promo Code
                </h3>
                <p className="text-base text-gray-600 font-medium">
                  $5 Sign-up Bonus + 20% Card Discount + $5 Extra Bonus
                </p>
              </div>

              {/* Promo Code Copy Area (2D Flat) */}
              <div className="bg-red-50 rounded-2xl p-5 md:p-6 mb-6 md:mb-8 border border-red-100 w-full">
                <div className="flex items-center justify-between gap-4 w-full">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-gray-500 font-bold mb-1 uppercase tracking-wider">Your Code</p>
                    <p className="text-3xl md:text-4xl font-extrabold text-red-600 font-mono tracking-widest truncate">
                      kzfx8
                    </p>
                  </div>
                  <button
                    onClick={() => copyToClipboard('kzfx8')}
                    className="flex-shrink-0 bg-red-600 hover:bg-red-700 text-white p-4 rounded-xl transition-colors active:scale-95 flex items-center justify-center border-2 border-red-700"
                    aria-label="Copy code"
                  >
                    {copiedCode === 'kzfx8' ? (
                      <FiCheck className="w-6 h-6" />
                    ) : (
                      <FiCopy className="w-6 h-6" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-auto pt-2 w-full">
              <a
                href="https://url.hk/i/en/kzfx8"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-gray-900 hover:bg-black text-white py-4 px-6 rounded-xl font-bold flex items-center justify-center space-x-2 transition-colors text-lg border-2 border-gray-900 group"
              >
                <span>Apply Code Now</span>
                <FiExternalLink className="w-5 h-5 group-hover:translate-x-1 transition-transform flex-shrink-0" />
              </a>
            </div>
          </div>

          {/* Right Column: Steps Box (2D Style) */}
          <div className="lg:col-span-3 bg-white/10 rounded-3xl p-6 md:p-8 border-2 border-white/20 flex flex-col h-full w-full">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-6 md:mb-8 flex items-center space-x-3 border-b border-white/10 pb-4 w-full">
              <FiGift className="w-6 h-6 text-orange-300 flex-shrink-0" />
              <span>How to Claim Your $10 Total Bonus</span>
            </h3>
            
            {/* Steps Grid */}
            <div className="grid sm:grid-cols-2 gap-6 md:gap-8 flex-grow w-full">
              
              <div className="flex items-start space-x-4 w-full">
                <span className="flex-shrink-0 w-10 h-10 bg-white text-red-600 rounded-full flex items-center justify-center font-bold text-lg border-2 border-red-100">
                  1
                </span>
                <div className="w-full min-w-0">
                  <p className="font-bold text-white text-lg mb-1">Register Account</p>
                  <p className="text-red-100 text-sm leading-relaxed">Download app or visit website. Enter code <strong className="text-orange-300 font-mono bg-black/20 px-1.5 py-0.5 rounded">kzfx8</strong> during signup to get a $5 bonus.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 w-full">
                <span className="flex-shrink-0 w-10 h-10 bg-white text-red-600 rounded-full flex items-center justify-center font-bold text-lg border-2 border-red-100">
                  2
                </span>
                <div className="w-full min-w-0">
                  <p className="font-bold text-white text-lg mb-1">Verify Identity</p>
                  <p className="text-red-100 text-sm leading-relaxed">Complete your KYC verification securely to unlock all features and card applications.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 w-full">
                <span className="flex-shrink-0 w-10 h-10 bg-white text-red-600 rounded-full flex items-center justify-center font-bold text-lg border-2 border-red-100">
                  3
                </span>
                <div className="w-full min-w-0">
                  <p className="font-bold text-white text-lg mb-1">Select & Apply Code</p>
                  <p className="text-red-100 text-sm leading-relaxed">Choose your card. Apply code <strong className="text-orange-300 font-mono bg-black/20 px-1.5 py-0.5 rounded">kzfx8</strong> before payment for a 20% discount.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 w-full">
                <span className="flex-shrink-0 w-10 h-10 bg-white text-red-600 rounded-full flex items-center justify-center font-bold text-lg border-2 border-red-100">
                  4
                </span>
                <div className="w-full min-w-0">
                  <p className="font-bold text-white text-lg mb-1">Claim Extra $5</p>
                  <p className="text-red-100 text-sm leading-relaxed">Once card purchase is confirmed, contact customer support to claim an additional $5 USD.</p>
                </div>
              </div>
              
            </div>
            
            {/* Features Bottom Row */}
            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between sm:justify-start flex-wrap gap-4 md:gap-8 w-full">
               <div className="flex items-center space-x-2 text-orange-200">
                 <FiShield className="w-5 h-5 flex-shrink-0" />
                 <span className="text-sm font-bold">100% Verified</span>
               </div>
               <div className="flex items-center space-x-2 text-orange-200">
                 <FiCreditCard className="w-5 h-5 flex-shrink-0" />
                 <span className="text-sm font-bold">All Cards Support</span>
               </div>
               <div className="flex items-center space-x-2 text-orange-200">
                 <FiDollarSign className="w-5 h-5 flex-shrink-0" />
                 <span className="text-sm font-bold">Total $10 Bonus</span>
               </div>
            </div>
          </div>
        </div>

        {/* Bottom Link */}
        <div className="text-center w-full flex justify-center px-4">
          <a
            href="https://url.hk/i/en/kzfx8"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 text-white/80 hover:text-white font-bold text-base md:text-lg border-b-2 border-white/30 hover:border-white pb-1 transition-colors"
          >
            <span>View latest RedotPay official promotions</span>
            <FiExternalLink className="w-4 h-4 flex-shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}