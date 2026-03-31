'use client';

import { FiDownloadCloud, FiUserPlus, FiCreditCard, FiTag, FiMessageCircle, FiExternalLink } from 'react-icons/fi';

export default function Tutorial() {
  const steps = [
    {
      id: 1,
      icon: <FiDownloadCloud className="w-6 h-6 sm:w-8 sm:h-8 text-red-600" />,
      title: 'Download & Visit',
      description: 'Download the app from the Play Store or App Store. Once installed, open the app and navigate to the "Register" screen. Click "Register Now" to begin the registration process.',
      image: '/1image.png'
    },
    {
      id: 2,
      icon: <FiUserPlus className="w-6 h-6 sm:w-8 sm:h-8 text-red-600" />,
      title: 'Register & Claim $5',
      description: 'Register with your email or mobile number and create a password. Make sure to enter the referral code "Kzfx8" to claim your bonus. Click next and complete the registration process to receive your $5 bonus.',
      image: '/2image.png'
    },
    { 
      id: 3,
      icon: <FiMessageCircle className="w-6 h-6 sm:w-8 sm:h-8 text-red-600" />,
      title: 'Account KYC Verification',
      description: 'To ensure the security of your account, you will need to complete the KYC (Know Your Customer) verification process. This typically involves submitting a valid ID and a selfie for identity verification. Follow the prompts in the app to complete this step.',
      image: '/3image.png'
    },
    {
      id: 4,
      icon: <FiCreditCard className="w-6 h-6 sm:w-8 sm:h-8 text-red-600" />,
      title: 'Select Your Card',
      description: 'Once you have logged into the app, navigate to the home page and click on the "Card" option in the footer. Here, you can choose between a virtual card for $10 or a physical card for $100. Select your preferred card type and click on "order card".',
      image: '/4image.png'
    },
    {
      id: 5,
      icon: <FiTag className="w-6 h-6 sm:w-8 sm:h-8 text-red-600" />,
      title: 'Apply 20% Discount',
      description: 'Before completing your purchase, enter the promo code "RTC50" And "RTC100" to receive a 20% discount on your card. Add your billing address and click the "Pay" button to finalize your purchase.',
      image: '/5image.png'
    }
  ];

  return (
    <section id="tutorial" className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto w-full">
        
        <div className="text-center mb-16 lg:mb-24 flex flex-col items-center">
          <div className="inline-flex items-center justify-center space-x-2 bg-red-100 text-red-700 px-4 py-2 rounded-full text-xs sm:text-sm font-bold mb-4 sm:mb-6 border border-red-200">
            <span>Step-by-Step Guide</span>
          </div>
          <h2 className="text-3xl sm:text-3xl lg:text-5xl xl:text-6xl font-extrabold text-gray-900 mb-4 sm:mb-6 tracking-tight leading-tight">
            How to Claim Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-rose-500 to-orange-500">$10 USD</span> Bonus
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto font-medium leading-relaxed">
            Are you looking to earn some extra cash? Look no further than Redotpay! Follow these easy steps to successfully claim your referral bonus and start reaping the rewards.
          </p>
        </div>

        <div className="space-y-16 sm:space-y-24 lg:space-y-32 mb-16 lg:mb-24">
          {steps.map((step, index) => (
            <div 
              key={step.id} 
              className={`flex flex-col gap-8 lg:gap-16 w-full group ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center`}
            >
              
              <div className="w-full lg:w-1/2 flex flex-col space-y-4 sm:space-y-6">
                <div className="flex items-center space-x-4 sm:space-x-6">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white rounded-2xl flex items-center justify-center border-2 border-red-100 group-hover:bg-red-50 group-hover:border-red-300 transition-all duration-300 shadow-md flex-shrink-0">
                    {step.icon}
                  </div>
                  <span className="text-5xl sm:text-6xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-br from-red-200 to-rose-400 opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                    0{step.id}
                  </span>
                </div>
                
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 group-hover:text-red-600 transition-colors duration-300">
                  {step.title}
                </h3>
                
                <p className="text-base sm:text-lg text-gray-600 leading-relaxed font-medium">
                  {step.description}
                </p>
              </div>

              <div className="w-full lg:w-1/2 relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-red-500 via-rose-500 to-orange-500 rounded-[2rem] sm:rounded-[3rem] blur-xl opacity-20 group-hover:opacity-60 transition duration-500 animate-pulse"></div>
                
                <div className="relative p-1 rounded-[1.5rem] sm:rounded-[2rem] bg-gradient-to-br from-red-200 to-orange-200 group-hover:from-red-400 group-hover:to-orange-500 transition-all duration-500 overflow-hidden shadow-xl">
                  <div className="bg-white rounded-[1.3rem] sm:rounded-[1.8rem] overflow-hidden aspect-video flex items-center justify-center p-2">
                    <img 
                      src={step.image} 
                      alt={step.title} 
                      className="w-full h-full object-cover rounded-xl sm:rounded-2xl group-hover:scale-105 transition-transform duration-700 ease-in-out"
                      onError={(e) => {
                        e.target.src = `https://via.placeholder.com/800x450/fee2e2/dc2626?text=Step+${step.id}`;
                      }}
                    />
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        <div className="relative w-full rounded-3xl sm:rounded-[2.5rem] overflow-hidden shadow-2xl group">
          <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-rose-600 to-orange-600 transition-transform duration-1000 group-hover:scale-105"></div>
          <div className="absolute -top-24 -right-24 w-64 sm:w-96 h-64 sm:h-96 bg-white/20 rounded-full blur-[60px] sm:blur-[80px] animate-pulse pointer-events-none"></div>
          
          <div className="relative z-10 p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 w-full border border-white/20 rounded-3xl sm:rounded-[2.5rem]">
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 w-full lg:w-2/3">
              <div className="bg-white/20 p-4 rounded-2xl flex-shrink-0 border border-white/30 backdrop-blur-md">
                <FiMessageCircle className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl sm:text-2xl lg:text-4xl font-extrabold text-white mb-2 sm:mb-3">
                  Final Step: Claim Extra $5 USDT
                </h3>
                <p className="text-red-50 text-sm sm:text-base lg:text-lg leading-relaxed font-medium">
                  After purchasing your card, do not forget to contact our customer support to claim an additional $5 USDT bonus on Redotpay. With Redotpay, earning extra cash has never been easier!
                </p>
              </div>
            </div>
            
            <a
              href="https://url.hk/i/en/Kzfx8"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-white text-red-600 px-6 sm:px-8 py-4 rounded-2xl font-black text-base sm:text-lg shadow-lg hover:shadow-2xl hover:shadow-white/20 transition-all duration-300 hover:-translate-y-1 flex-shrink-0"
            >
              <span>Get Started Now</span>
              <FiExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}