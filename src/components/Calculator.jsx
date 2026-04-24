'use client';

import { useState, useCallback, useContext } from 'react';
import { calculateCashoutFee } from '../data/mfsData';
import { Smartphone, Phone, TrendingDown, TrendingUp, Info, ChevronDown, ChevronUp } from 'lucide-react';
import { LangContext } from '../context/LangContext';

const translations = {
  en: {
    cashout: 'Cashout',
    chargeCalc: 'Charge Calculator',
    method: 'Cashout Method',
    app: 'App',
    enterAmount: 'Enter Amount',
    quickSelect: 'Quick Select',
    cashoutFee: 'Cashout Fee',
    for: 'for',
    via: 'via',
    viaApp: (name) => `${name} App`,
    viaUssd: (code) => code,
    youPay: 'You Pay (With Fee)',
    youReceive: 'You Receive (Without Fee)',
    chargeInfo: (name, method, rate) => `${name} charge from ${method} is ${rate}% per transaction`,
    faq: (name) => `${name} Cashout FAQ`,
  },
  bn: {
    cashout: 'ক্যাশআউট',
    chargeCalc: 'চার্জ ক্যালকুলেটর',
    method: 'ক্যাশআউট পদ্ধতি',
    app: 'অ্যাপ',
    enterAmount: 'পরিমাণ লিখুন',
    quickSelect: 'দ্রুত নির্বাচন',
    cashoutFee: 'ক্যাশআউট চার্জ',
    for: 'এর জন্য',
    via: 'মাধ্যমে',
    viaApp: (name) => `${name} অ্যাপ`,
    viaUssd: (code) => code,
    youPay: 'আপনি দেবেন (চার্জ সহ)',
    youReceive: 'আপনি পাবেন (চার্জ ছাড়া)',
    chargeInfo: (name, method, rate) => `${name} থেকে ${method} ক্যাশআউট চার্জ প্রতি লেনদেনে ${rate}%`,
    faq: (name) => `${name} ক্যাশআউট FAQ`,
  }
};

export default function Calculator({ provider }) {
  const { lang } = useContext(LangContext);
  const t = translations[lang];

  const [amount, setAmount] = useState('1000');
  const [method, setMethod] = useState('app');
  const [selectedQuick, setSelectedQuick] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);

  const quickAmounts = [2000, 5000, 10000, 15000, 25000];
  const numericAmount = parseFloat(amount) || 0;
  const result = calculateCashoutFee(numericAmount, provider, method);

  const handleQuickAmount = useCallback((val) => {
    setAmount(val.toString());
    setSelectedQuick(val);
  }, []);

  const handleInput = useCallback((val) => {
    setAmount(val);
    setSelectedQuick(null);
  }, []);

  const methodLabel = method === 'app'
    ? t.viaApp(provider.name)
    : t.viaUssd(provider.ussdCode);

  return (
    <div className="max-w-lg mx-auto space-y-4 animate-fadeInUp">
      <div
        className="rounded-3xl overflow-hidden shadow-xl"
        style={{ background: provider.bgGradient }}
      >
        <div className="px-6 py-6" style={{ background: provider.gradient }}>
          <div className="flex items-center gap-4">
            <div className="logo-circle-lg" style={{ boxShadow: `0 6px 24px ${provider.color}40` }}>
              <img src={provider.logo} alt={provider.name} />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-white leading-tight">
                {provider.name} {t.cashout}
              </h2>
              <p className="text-white/80 text-sm font-medium mt-0.5">{t.chargeCalc}</p>
            </div>
          </div>
        </div>

        <div className="px-5 py-5 space-y-5">
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">{t.method}</p>
            <div className="method-toggle" style={{ background: `${provider.color}15` }}>
              <button
                className={method === 'app' ? 'active' : ''}
                onClick={() => setMethod('app')}
                style={{ color: method === 'app' ? provider.color : '#888' }}
              >
                <span className="flex items-center justify-center gap-1.5">
                  <Smartphone size={13} />
                  {t.app}
                  <span className="opacity-70">{provider.appRate}%</span>
                </span>
              </button>
              <button
                className={method === 'ussd' ? 'active' : ''}
                onClick={() => setMethod('ussd')}
                style={{ color: method === 'ussd' ? provider.color : '#888' }}
              >
                <span className="flex items-center justify-center gap-1.5">
                  <Phone size={13} />
                  {provider.ussdCode}
                  <span className="opacity-70">{provider.ussdRate}%</span>
                </span>
              </button>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">{t.enterAmount}</p>
            <div
              className="glass-card rounded-2xl px-5 py-4 flex items-center gap-3"
              style={{ border: `2px solid ${numericAmount > 0 ? provider.borderColor : 'rgba(0,0,0,0.06)'}` }}
            >
              <span className="text-3xl font-black" style={{ color: provider.color }}>৳</span>
              <input
                type="number"
                value={amount}
                onChange={(e) => handleInput(e.target.value)}
                className="flex-1 text-3xl font-black bg-transparent border-none outline-none text-gray-900 min-w-0"
                placeholder="0"
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">{t.quickSelect}</p>
            <div className="grid grid-cols-5 gap-2">
              {quickAmounts.map((q) => (
                <button
                  key={q}
                  onClick={() => handleQuickAmount(q)}
                  className={`quick-btn ${selectedQuick === q ? 'selected' : ''}`}
                  style={{
                    background: selectedQuick === q ? provider.color : `${provider.color}12`,
                    color: selectedQuick === q ? 'white' : provider.color,
                    borderColor: selectedQuick === q ? provider.color : 'transparent',
                    padding: '8px 4px',
                    fontSize: '12px',
                    whiteSpace: 'nowrap',
                    justifyContent: 'center',
                    width: '100%',
                  }}
                >
                  ৳{(q / 1000).toFixed(0)}k
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {numericAmount > 0 && (
        <div className="space-y-3 animate-scaleIn">
          <div
            className="rounded-3xl overflow-hidden glass-card"
            style={{ border: `1px solid ${provider.borderColor}` }}
          >
            <div className="px-5 pt-5 pb-3" style={{ background: `${provider.color}08` }}>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">{t.cashoutFee}</p>
              <div className="flex items-end gap-2">
                <span className="fee-display animate-countUp" style={{ color: provider.color }}>
                  ৳{result.fee.toLocaleString()}
                </span>
                <span className="text-base font-semibold text-gray-400 mb-2">({result.rate}%)</span>
              </div>
              <p className="text-sm text-gray-500 font-medium">
                {t.for} ৳{numericAmount.toLocaleString()} {t.via} {methodLabel}
              </p>
            </div>

            <div className="px-5 py-4 space-y-3">
              <div
                className="flex items-center justify-between rounded-2xl px-4 py-3"
                style={{ background: `${provider.color}08` }}
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: provider.color }}>
                    <TrendingUp size={14} color="white" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">{t.youPay}</p>
                    <p className="text-sm font-bold text-gray-700">
                      {numericAmount.toLocaleString()} + {result.fee} =
                    </p>
                  </div>
                </div>
                <span className="text-lg font-extrabold" style={{ color: provider.color }}>
                  ৳{result.withFee.toLocaleString()}
                </span>
              </div>

              <div className="flex items-center justify-between rounded-2xl px-4 py-3 bg-gray-50">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-gray-600">
                    <TrendingDown size={14} color="white" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">{t.youReceive}</p>
                    <p className="text-sm font-bold text-gray-700">
                      {numericAmount.toLocaleString()} - {result.fee} =
                    </p>
                  </div>
                </div>
                <span className="text-lg font-extrabold text-gray-700">
                  ৳{result.withoutFee.toLocaleString()}
                </span>
              </div>

              <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-50">
                <Info size={14} className="text-blue-400 shrink-0" />
                <p className="text-xs text-blue-600 font-medium">
                  {t.chargeInfo(provider.name, method === 'app' ? (lang === 'bn' ? 'অ্যাপ' : 'App') : 'USSD', result.rate)}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="glass-card rounded-3xl overflow-hidden animate-fadeInUp stagger-3">
        <div className="px-5 py-4 border-b border-gray-100">
          <h3 className="font-bold text-gray-800 text-base">{t.faq(provider.name)}</h3>
        </div>
        <div className="divide-y divide-gray-100">
          {provider.faqItems.map((faq, i) => (
            <div key={i} className="overflow-hidden">
              <button
                className="w-full text-left px-5 py-4 flex items-start justify-between gap-3 hover:bg-gray-50 transition-colors"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <span className="text-sm font-semibold text-gray-800 leading-snug">{faq.question}</span>
                <span className="shrink-0 mt-0.5" style={{ color: provider.color }}>
                  {openFaq === i ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </span>
              </button>
              {openFaq === i && (
                <div className="px-5 pb-4 animate-fadeIn">
                  <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}