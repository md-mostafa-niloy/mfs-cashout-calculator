'use client';

import { FiSmartphone, FiCreditCard, FiTrendingUp, FiCheckCircle } from 'react-icons/fi';

export default function Introduction() {
  return (
    <section className="py-12 md:py-20 px-4 md:px-8 bg-white w-full overflow-hidden">
      <div className="max-w-7xl mx-auto w-full">
        
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16 w-full flex flex-col items-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            What is <span className="text-red-600">RedotPay?</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto font-medium">
            A cryptocurrency payment solution that bridges the gap between digital assets and everyday spending.
          </p>
        </div>

        {/* Main Content Grid (Text & Images) */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center mb-16 w-full">
          
          {/* 2D Bento Image Grid */}
          <div className="order-2 md:order-1 w-full grid grid-cols-2 gap-4">
            
            {/* Image 1 - Frame er sathe misano (No padding) */}
            <div className="col-span-2 rounded-2xl md:rounded-3xl overflow-hidden border border-gray-200 shadow-lg bg-gray-50 flex">
              <img
                src="/hero.png"
                alt="RedotPay Dashboard"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            
            {/* Image 2 */}
            <div className="col-span-1 rounded-2xl overflow-hidden border border-gray-200 shadow-md bg-white p-3 flex items-center justify-center hover:border-red-200 transition-colors">
              <img
                src="/apply-card.webp"
                alt="Apply for Card"
                className="w-full h-auto object-contain hover:scale-105 transition-transform duration-500"
              />
            </div>
            
            {/* Image 3 */}
            <div className="col-span-1 rounded-2xl overflow-hidden border border-gray-200 shadow-md bg-white p-3 flex items-center justify-center hover:border-red-200 transition-colors">
              <img
                src="/id.webp"
                alt="Identity Verification"
                className="w-full h-auto object-contain hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="order-1 md:order-2 w-full flex flex-col space-y-6">
            <div>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-4 font-medium">
                <strong className="text-gray-900 font-extrabold text-lg sm:text-xl">RedotPay</strong> is a cryptocurrency payment solution provider that bridges the gap between digital assets and everyday spending. At its core, RedotPay offers virtual and physical crypto cards that let you spend your cryptocurrency anywhere Visa or Mastercard is accepted.
              </p>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed font-medium">
                Imagine having Bitcoin, Ethereum, or USDT sitting in your wallet, but you need to pay for groceries or book a flight. RedotPay solves this exact problem by letting you convert your crypto to fiat currency instantly.
              </p>
            </div>

            <div className="grid gap-3 sm:gap-4 w-full">
              {[
                "Supports 20+ cryptocurrencies including BTC, ETH, USDT",
                "Mobile app for iOS and Android with real-time tracking",
                "Proper licensing and regulatory compliance",
                "Competitive exchange rates with transparent fees"
              ].map((feature, index) => (
                <div key={index} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-xl border border-gray-200 hover:border-red-200 hover:bg-white hover:shadow-md transition-all duration-300 w-full group">
                  <div className="bg-red-100 p-1.5 rounded-lg flex-shrink-0 mt-0.5 group-hover:bg-red-600 transition-colors">
                    <FiCheckCircle className="w-5 h-5 text-red-600 group-hover:text-white transition-colors" />
                  </div>
                  <span className="text-base font-bold text-gray-800 leading-snug">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Landscape Cards (Soman Grid Size) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full auto-rows-fr">
          
          {/* Card 1 */}
          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start p-6 lg:p-8 bg-white rounded-2xl md:rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-red-200 transition-all duration-300 h-full w-full">
            <div className="bg-red-50 p-4 rounded-xl flex-shrink-0 mb-4 sm:mb-0 lg:mb-4 xl:mb-0 mr-0 sm:mr-5 lg:mr-0 xl:mr-5">
              <FiCreditCard className="w-8 h-8 text-red-600" />
            </div>
            <div className="flex-1 flex flex-col justify-center">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">Virtual & Physical Cards</h3>
              <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
                Choose from instant virtual cards or premium physical cards shipped globally. Both work perfectly anywhere.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start p-6 lg:p-8 bg-white rounded-2xl md:rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-red-200 transition-all duration-300 h-full w-full">
            <div className="bg-rose-50 p-4 rounded-xl flex-shrink-0 mb-4 sm:mb-0 lg:mb-4 xl:mb-0 mr-0 sm:mr-5 lg:mr-0 xl:mr-5">
              <FiSmartphone className="w-8 h-8 text-red-600" />
            </div>
            <div className="flex-1 flex flex-col justify-center">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">Mobile App Control</h3>
              <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
                Manage your crypto cards on the go with an intuitive app. Track spending, freeze cards, and convert instantly.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start p-6 lg:p-8 bg-white rounded-2xl md:rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-red-200 transition-all duration-300 h-full w-full">
            <div className="bg-orange-50 p-4 rounded-xl flex-shrink-0 mb-4 sm:mb-0 lg:mb-4 xl:mb-0 mr-0 sm:mr-5 lg:mr-0 xl:mr-5">
              <FiTrendingUp className="w-8 h-8 text-red-600" />
            </div>
            <div className="flex-1 flex flex-col justify-center">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">Real-Time Conversion</h3>
              <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
                Convert your cryptocurrency to fiat currency instantly at competitive rates. No waiting, no complications.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}