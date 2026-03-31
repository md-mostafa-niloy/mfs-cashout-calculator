'use client';

import { FiExternalLink, FiCheck, FiZap, FiGlobe, FiSmartphone, FiShield } from 'react-icons/fi';

export default function CardComparison() {
  const cards = [
    {
      name: 'Virtual Card',
      type: 'Instant Access',
      annualFee: 'Free',
      issuanceFee: '$10',
      atmLimit: 'N/A',
      spendingLimit: '$100,000 / Day',
      features: [
        'Instant issuance',
        'Online payments',
        'No physical shipping',
        'Perfect for e-commerce',
        'Apple/Google Pay ready',
      ],
      highlight: false,
      link: 'https://url.hk/i/en/kzfx8',
    },
    {
      name: 'Physical Card',
      type: 'Global Use',
      annualFee: 'Free',
      issuanceFee: '$100',
      atmLimit: '$100,000 / Day',
      spendingLimit: '$100,000 / Day',
      features: [
        'Global acceptance',
        'ATM cash withdrawal',
        'Chip & PIN security',
        'In-store payments',
        'Fast delivery',
      ],
      highlight: true,
      link: 'https://url.hk/i/en/kzfx8',
    },
  ];

  return (
    <section id="cards" className="py-12 md:py-20 px-4 md:px-8 bg-gray-50 w-full overflow-hidden">
      
      <div className="max-w-7xl mx-auto w-full">
        
        <div className="text-center mb-10 md:mb-16 w-full flex flex-col items-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-4 tracking-tight w-full break-words">
            Choose Your <span className="text-red-600">Card Plan</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto font-medium w-full break-words">
            From instant virtual cards to global physical cards, find the perfect option for your crypto spending needs.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto mb-12 md:mb-16 items-stretch w-full">
          {cards.map((card, index) => (
            <div
              key={index}
              className="relative flex flex-col h-full w-full min-w-0"
            >
              {card.highlight && (
                <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-rose-500 rounded-[2rem] blur-sm opacity-50 animate-pulse"></div>
              )}
              
              <div className={`relative bg-white rounded-3xl overflow-hidden flex flex-col h-full w-full z-10 transition-colors duration-300 ${
                card.highlight 
                  ? 'border-4 border-red-500' 
                  : 'border-2 border-gray-200 hover:border-red-200'
              }`}>
                
                {card.highlight && (
                  <div className="bg-red-600 text-white text-center py-2.5 font-bold flex items-center justify-center space-x-2 text-sm uppercase tracking-wider w-full">
                    <FiZap className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate">Most Popular Choice</span>
                  </div>
                )}

                <div className="p-6 md:p-10 flex-1 flex flex-col h-full w-full">
                  
                  <div className="mb-6 md:mb-8 text-center w-full">
                    <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-2 break-words">{card.name}</h3>
                    <p className={`font-bold inline-block px-4 py-1 rounded-full text-sm ${card.highlight ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'}`}>
                      {card.type}
                    </p>
                  </div>

                  <div className="mb-8 p-5 md:p-6 bg-gray-50 rounded-2xl border-2 border-gray-100 w-full">
                    <div className="grid grid-cols-2 gap-y-6 gap-x-4 w-full">
                      <div className="min-w-0">
                        <p className="text-xs md:text-sm text-gray-500 font-bold mb-1 uppercase tracking-wider truncate">Annual Fee</p>
                        <p className="text-lg md:text-xl font-bold text-gray-900 break-words">{card.annualFee}</p>
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs md:text-sm text-gray-500 font-bold mb-1 uppercase tracking-wider truncate">Issuance Fee</p>
                        <div className="flex items-baseline space-x-2 flex-wrap">
                          <p className="text-lg md:text-xl font-bold text-red-600">{card.issuanceFee}</p>
                          {card.issuanceFee !== 'Free' && <span className="text-xs text-gray-500 line-through">${parseInt(card.issuanceFee.replace('$', '')) / 0.8}</span>}
                        </div>
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs md:text-sm text-gray-500 font-bold mb-1 uppercase tracking-wider truncate">ATM Limit</p>
                        <p className="text-base md:text-lg font-bold text-gray-900 break-words">{card.atmLimit}</p>
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs md:text-sm text-gray-500 font-bold mb-1 uppercase tracking-wider truncate">Spending Limit</p>
                        <p className="text-base md:text-lg font-bold text-gray-900 break-words">{card.spendingLimit}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-8 flex-1 w-full">
                    <p className="font-bold text-gray-900 mb-4 text-lg">Key Features:</p>
                    <ul className="space-y-4 w-full">
                      {card.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start space-x-3 w-full">
                          <div className="bg-red-100 p-1 rounded-full mt-0.5 flex-shrink-0">
                            <FiCheck className="w-4 h-4 text-red-600" />
                          </div>
                          <span className="text-gray-700 font-medium break-words leading-snug">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto pt-4 w-full">
                    <a
                      href={card.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-4 md:py-5 px-6 rounded-2xl font-bold flex items-center justify-center space-x-2 transition-colors text-lg border-2 ${
                        card.highlight
                          ? 'bg-red-600 hover:bg-red-700 text-white border-red-600 hover:border-red-700'
                          : 'bg-white hover:bg-gray-50 text-gray-900 border-gray-900'
                      }`}
                    >
                      <span className="text-center truncate">Get {card.name}</span>
                      <FiExternalLink className="w-5 h-5 flex-shrink-0" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl border-2 border-gray-200 p-6 md:p-10 lg:p-12 w-full flex flex-col items-center">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-10 text-center w-full break-words">
            Standard Features Included With <span className="text-red-600">All Cards</span>
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 w-full items-stretch">
            
            <div className="bg-gray-50 rounded-2xl p-6 border-2 border-gray-100 flex flex-col items-center text-center h-full w-full">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-red-50 rounded-2xl flex items-center justify-center mb-4 border border-red-100 flex-shrink-0">
                <FiGlobe className="w-8 h-8 md:w-10 md:h-10 text-red-600" />
              </div>
              <p className="font-bold text-gray-900 text-lg mb-2 break-words">Multi-Currency</p>
              <p className="text-sm md:text-base text-gray-600 break-words font-medium">Support for 20+ top cryptocurrencies</p>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-6 border-2 border-gray-100 flex flex-col items-center text-center h-full w-full">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-red-50 rounded-2xl flex items-center justify-center mb-4 border border-red-100 flex-shrink-0">
                <FiZap className="w-8 h-8 md:w-10 md:h-10 text-red-600" />
              </div>
              <p className="font-bold text-gray-900 text-lg mb-2 break-words">Real-Time</p>
              <p className="text-sm md:text-base text-gray-600 break-words font-medium">Instant crypto-to-fiat conversion</p>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-6 border-2 border-gray-100 flex flex-col items-center text-center h-full w-full">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-red-50 rounded-2xl flex items-center justify-center mb-4 border border-red-100 flex-shrink-0">
                <FiSmartphone className="w-8 h-8 md:w-10 md:h-10 text-red-600" />
              </div>
              <p className="font-bold text-gray-900 text-lg mb-2 break-words">Mobile App</p>
              <p className="text-sm md:text-base text-gray-600 break-words font-medium">Full control via iOS & Android</p>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-6 border-2 border-gray-100 flex flex-col items-center text-center h-full w-full">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-red-50 rounded-2xl flex items-center justify-center mb-4 border border-red-100 flex-shrink-0">
                <FiShield className="w-8 h-8 md:w-10 md:h-10 text-red-600" />
              </div>
              <p className="font-bold text-gray-900 text-lg mb-2 break-words">Bank-Grade</p>
              <p className="text-sm md:text-base text-gray-600 break-words font-medium">Top-tier security & compliance</p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}