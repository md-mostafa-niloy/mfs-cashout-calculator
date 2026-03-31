'use client';

import { BsStarFill, BsHandThumbsUpFill, BsHandThumbsDownFill, BsBoxArrowUpRight } from 'react-icons/bs';

export default function Reviews() {
  const positives = [
    {
      title: 'Easy Setup',
      description: 'Registration and KYC process is straightforward and completed within 24-48 hours',
    },
    {
      title: 'Practical Solution',
      description: 'Crypto holders appreciate finally having a reliable way to spend digital assets in the real world',
    },
    {
      title: 'Great App Experience',
      description: 'Mobile app gets praise for its clean interface and intuitive navigation',
    },
    {
      title: 'Transaction Speed',
      description: 'Crypto-to-fiat conversions happen almost instantly, making checkout smooth',
    },
  ];

  const considerations = [
    {
      title: 'Fees',
      description: 'While competitive, some users wish transaction fees were slightly lower',
    },
    {
      title: 'Geographic Limitations',
      description: 'Service availability varies by region, with some countries having restrictions',
    },
    {
      title: 'Customer Support',
      description: 'Response times are generally good, though some report delays during peak periods',
    },
    {
      title: 'Card Delivery',
      description: 'Physical card shipping can take 2-4 weeks depending on location',
    },
  ];

  return (
    <section id="reviews" className="py-12 md:py-20 px-4 md:px-8 bg-gray-50 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto w-full">
        
        <div className="text-center mb-10 md:mb-16 w-full flex flex-col items-center">
          <div className="flex items-center justify-center space-x-1.5 mb-6 flex-wrap">
            {[1, 2, 3, 4].map((star) => (
              <BsStarFill key={star} className="w-6 h-6 md:w-8 md:h-8 text-yellow-400 flex-shrink-0" />
            ))}
            <BsStarFill className="w-6 h-6 md:w-8 md:h-8 text-yellow-400 flex-shrink-0" style={{ clipPath: 'inset(0 50% 0 0)' }} />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight w-full break-words">
            What Users Are <span className="text-red-600">Saying</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto font-medium w-full break-words">
            RedotPay has garnered attention in the crypto payment space with generally positive feedback from users worldwide.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-16 items-stretch w-full">
          
          <div className="bg-white rounded-3xl p-6 md:p-10 border-2 border-gray-200 hover:border-green-200 transition-colors duration-300 flex flex-col h-full w-full">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-green-50 rounded-2xl flex items-center justify-center flex-shrink-0 border border-green-100">
                <BsHandThumbsUpFill className="w-6 h-6 md:w-7 md:h-7 text-green-600 flex-shrink-0" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 break-words flex-1">What Users Like</h3>
            </div>
            <div className="space-y-6 md:space-y-8 flex-1">
              {positives.map((item, index) => (
                <div key={index} className="relative pl-6 md:pl-8 before:absolute before:left-0 before:top-2 before:bottom-0 before:w-1.5 before:bg-green-500 before:rounded-full w-full">
                  <h4 className="text-lg md:text-xl font-bold text-gray-900 mb-1.5 break-words">{item.title}</h4>
                  <p className="text-sm md:text-base text-gray-600 font-medium leading-relaxed break-words">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 md:p-10 border-2 border-gray-200 hover:border-orange-200 transition-colors duration-300 flex flex-col h-full w-full">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-orange-50 rounded-2xl flex items-center justify-center flex-shrink-0 border border-orange-100">
                <BsHandThumbsDownFill className="w-6 h-6 md:w-7 md:h-7 text-orange-600 flex-shrink-0" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 break-words flex-1">Common Feedback</h3>
            </div>
            <div className="space-y-6 md:space-y-8 flex-1">
              {considerations.map((item, index) => (
                <div key={index} className="relative pl-6 md:pl-8 before:absolute before:left-0 before:top-2 before:bottom-0 before:w-1.5 before:bg-orange-400 before:rounded-full w-full">
                  <h4 className="text-lg md:text-xl font-bold text-gray-900 mb-1.5 break-words">{item.title}</h4>
                  <p className="text-sm md:text-base text-gray-600 font-medium leading-relaxed break-words">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        <div className="bg-red-600 rounded-3xl p-6 md:p-12 mb-10 md:mb-14 text-white w-full">
          <h3 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 flex items-center space-x-3 w-full break-words">
            <BsStarFill className="w-6 h-6 md:w-8 md:h-8 text-yellow-300 flex-shrink-0" />
            <span>The Verdict</span>
          </h3>
          
          <div className="space-y-4 md:space-y-5 text-white w-full">
            <div className="bg-red-700/50 p-5 md:p-6 rounded-2xl w-full">
              <strong className="block mb-1 text-lg">Typical User Experience:</strong> 
              <p className="text-sm md:text-base text-red-50 leading-relaxed font-medium">Most users describe RedotPay as a solid middle-ground solution—not the cheapest option out there, but reliable and feature-rich enough to justify the costs. The platform works particularly well for frequent travelers and crypto enthusiasts who want flexibility in how they use their digital assets.</p>
            </div>
            <div className="bg-red-700/50 p-5 md:p-6 rounded-2xl w-full">
              <strong className="block mb-1 text-lg">Trust Factor:</strong> 
              <p className="text-sm md:text-base text-red-50 leading-relaxed font-medium">RedotPay operates with regulatory compliance and has built credibility in the crypto card market. Users appreciate the transparency around fees and the security measures in place to protect accounts.</p>
            </div>
            <div className="bg-red-700/50 p-5 md:p-6 rounded-2xl w-full">
              <strong className="block mb-1 text-lg">General Consensus:</strong> 
              <p className="text-sm md:text-base text-red-50 leading-relaxed font-medium">If you are looking for a practical way to bridge crypto and traditional spending, RedotPay delivers on its promise. It is not perfect, but it is dependable—and in the crypto world, that counts for a lot.</p>
            </div>
          </div>
        </div>

        <div className="text-center w-full px-2">
          <a
            href="https://url.hk/i/en/kzfx8"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center space-x-2 bg-gray-900 hover:bg-black text-white px-8 py-4 md:py-5 rounded-2xl font-bold text-base md:text-lg transition-colors w-full sm:w-auto border-2 border-gray-900"
          >
            <span className="truncate">Claim Your RedotPay Bonus</span>
            <BsBoxArrowUpRight className="w-5 h-5 flex-shrink-0" />
          </a>
        </div>

      </div>
    </section>
  );
}