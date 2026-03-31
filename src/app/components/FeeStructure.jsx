'use client';

import { BsCreditCard, BsArrowLeftRight, BsShieldExclamation, BsStars } from 'react-icons/bs';

export default function FeeStructure() {
  const currentYear = new Date().getFullYear();

  const applicationFees = [
    { type: 'Virtual Card Application', amount: '10.00 USD', desc: '-' },
    { type: 'Physical Card Application', amount: '100.00 USD', desc: '-' },
    { type: 'Mailing of Physical Card', amount: 'Waived', desc: '-' },
    { type: 'Virtual Card Replacement', amount: '5.00 / 10.00 USD', desc: '5 USD for first, 10 USD subsequent' },
    { type: 'Account Maintenance', amount: 'Waived', desc: 'Includes monthly & annual fees' },
    { type: 'Card Cancellation', amount: '2.00 USD', desc: 'Per card (virtual & physical)' },
  ];

  const transactionFees = [
    { type: 'Default Currency', amount: 'Waived', desc: '-' },
    { type: 'Non-default Currency', amount: '1.20%', desc: '-' },
    { type: 'Crypto Conversion', amount: '1.00%', desc: 'Transaction fee' },
    { type: 'ATM (HKD Card)', amount: '2.00%', desc: '-' },
    { type: 'ATM (USD Card)', amount: '2.00% / 3.00%', desc: '≤10k USD: 2% | >10k USD: 3%' },
    { type: 'Small Auth (≤ $1.00)', amount: '0.20 USD', desc: 'Waived for first 5 per month' },
    { type: 'Declined Transaction', amount: '0.50 USD', desc: 'Waived for first 3 per month' },
  ];

  const limits = [
    { type: 'Deposit Fee', amount: 'Free', desc: 'HKB & USD BIN' },
    { type: 'Balance Limit', amount: 'Unlimited', desc: 'HKB & USD BIN' },
    { type: 'Tx Limit (Per Tx)', amount: '100,000 USD', desc: '-' },
    { type: 'Tx Limit (Daily)', amount: '1,000,000 USD', desc: '-' },
    { type: 'ATM Frequency', amount: '3/Day | 30/Month', desc: '-' },
    { type: 'ATM Daily Limit', amount: '3,750 USD', desc: 'Varies by region' },
    { type: 'ATM Monthly Limit', amount: '50,000 USD', desc: 'Varies by region' },
  ];

  return (
    <section className="py-12 md:py-20 px-4 md:px-8 bg-gray-50 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto w-full">
        
        <div className="text-center mb-10 md:mb-16 w-full flex flex-col items-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-4 tracking-tight w-full break-words">
            Transparent <span className="text-red-600">Fee Structure</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto font-medium w-full break-words">
            No hidden charges. Know exactly what you are paying for with our updated December 2025 rates.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 md:gap-8 w-full items-stretch mb-10 md:mb-14">
          
          <div className="relative p-[3px] rounded-3xl w-full h-full group">
            <div className="absolute inset-0 bg-gradient-to-br from-red-400 via-rose-300 to-red-600 rounded-3xl animate-pulse opacity-80"></div>
            
            <div className="relative bg-white rounded-[21px] flex flex-col p-6 md:p-8 h-full w-full">
              <div className="flex items-center space-x-4 mb-6 md:mb-8 border-b-2 border-red-50 pb-6 w-full">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-red-50 rounded-2xl flex items-center justify-center flex-shrink-0 border border-red-100">
                  <BsCreditCard className="w-6 h-6 md:w-7 md:h-7 text-red-600" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 break-words flex-1">Card & Account</h3>
              </div>
              
              <ul className="flex-1 w-full flex flex-col">
                {applicationFees.map((fee, index) => (
                  <li key={index} className="flex justify-between items-start py-4 border-b-2 border-gray-50 last:border-0 last:pb-0 w-full">
                    <div className="pr-3 flex-1 min-w-0">
                      <p className="font-bold text-gray-800 text-sm md:text-base break-words leading-tight">{fee.type}</p>
                      {fee.desc !== '-' && <p className="text-xs md:text-sm text-gray-500 mt-1.5 font-medium break-words leading-snug">{fee.desc}</p>}
                    </div>
                    <div className="text-right pl-2 flex-shrink-0">
                      <p className="font-bold text-red-600 text-sm md:text-base whitespace-nowrap">{fee.amount}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative p-[3px] rounded-3xl w-full h-full group">
            <div className="absolute inset-0 bg-gradient-to-br from-rose-400 via-red-300 to-red-500 rounded-3xl animate-pulse opacity-80" style={{ animationDelay: '1s' }}></div>
            
            <div className="relative bg-white rounded-[21px] flex flex-col p-6 md:p-8 h-full w-full">
              <div className="flex items-center space-x-4 mb-6 md:mb-8 border-b-2 border-red-50 pb-6 w-full">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-red-50 rounded-2xl flex items-center justify-center flex-shrink-0 border border-red-100">
                  <BsArrowLeftRight className="w-6 h-6 md:w-7 md:h-7 text-red-600" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 break-words flex-1">Transactions</h3>
              </div>
              
              <ul className="flex-1 w-full flex flex-col">
                {transactionFees.map((fee, index) => (
                  <li key={index} className="flex justify-between items-start py-4 border-b-2 border-gray-50 last:border-0 last:pb-0 w-full">
                    <div className="pr-3 flex-1 min-w-0">
                      <p className="font-bold text-gray-800 text-sm md:text-base break-words leading-tight">{fee.type}</p>
                      {fee.desc !== '-' && <p className="text-xs md:text-sm text-gray-500 mt-1.5 font-medium break-words leading-snug">{fee.desc}</p>}
                    </div>
                    <div className="text-right pl-2 flex-shrink-0">
                      <p className="font-bold text-red-600 text-sm md:text-base whitespace-nowrap">{fee.amount}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative p-[3px] rounded-3xl w-full h-full group">
            <div className="absolute inset-0 bg-gradient-to-br from-red-500 via-rose-400 to-red-400 rounded-3xl animate-pulse opacity-80" style={{ animationDelay: '2s' }}></div>
            
            <div className="relative bg-white rounded-[21px] flex flex-col p-6 md:p-8 h-full w-full">
              <div className="flex items-center space-x-4 mb-6 md:mb-8 border-b-2 border-red-50 pb-6 w-full">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-red-50 rounded-2xl flex items-center justify-center flex-shrink-0 border border-red-100">
                  <BsShieldExclamation className="w-6 h-6 md:w-7 md:h-7 text-red-600" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 break-words flex-1">Card Limits</h3>
              </div>
              
              <ul className="flex-1 w-full flex flex-col">
                {limits.map((fee, index) => (
                  <li key={index} className="flex justify-between items-start py-4 border-b-2 border-gray-50 last:border-0 last:pb-0 w-full">
                    <div className="pr-3 flex-1 min-w-0">
                      <p className="font-bold text-gray-800 text-sm md:text-base break-words leading-tight">{fee.type}</p>
                      {fee.desc !== '-' && <p className="text-xs md:text-sm text-gray-500 mt-1.5 font-medium break-words leading-snug">{fee.desc}</p>}
                    </div>
                    <div className="text-right pl-2 flex-shrink-0">
                      <p className="font-bold text-red-600 text-sm md:text-base whitespace-nowrap">{fee.amount}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        <div className="bg-red-50 border-2 border-red-200 rounded-3xl p-6 md:p-10 flex flex-col sm:flex-row items-start sm:items-center gap-6 w-full relative overflow-hidden transition-colors hover:border-red-300">
          <div className="bg-red-600 p-4 md:p-5 rounded-2xl flex-shrink-0 border-2 border-red-700">
            <BsStars className="w-8 h-8 md:w-10 md:h-10 text-white animate-pulse" />
          </div>
          <div className="flex-1 min-w-0 w-full">
            <h3 className="font-bold text-gray-900 mb-2 md:mb-3 text-xl md:text-2xl break-words">
              Special Promotion for {currentYear}
            </h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed font-medium break-words">
              RedotPay is offering a 20% discount on card applications. Sign up through our official referral link with promo code <strong className="text-red-600 bg-red-100 px-1.5 py-0.5 rounded border border-red-200 whitespace-nowrap">kzfx8</strong> to claim your sign-up bonuses and reduced fees.
            </p>
          </div>
        </div>
        
      </div>
    </section>
  );
}