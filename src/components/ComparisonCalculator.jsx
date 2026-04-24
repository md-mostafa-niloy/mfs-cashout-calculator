'use client';

import { useState, useCallback, useContext } from 'react';
import Link from 'next/link';
import { mfsProviders, calculateCashoutFee } from '../data/mfsData';
import { Smartphone, Phone, ArrowRight, Shield, Zap, BarChart3, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';
import { LangContext } from '../context/LangContext';

const translations = {
  en: {
    badge: 'Bangladesh MFS Charge Calculator',
    title: 'Compare Cashout Charges',
    subtitle: 'Find the cheapest cashout option among bKash, Nagad, Rocket & Upay',
    method: 'Cashout Method',
    app: 'App',
    ussd: 'USSD Code',
    enterAmount: 'Enter Amount',
    quickSelect: 'Quick Select',
    cheapestMsg: (name, fee, amount) => `${name} is cheapest — only ৳${fee} for ৳${amount}`,
    calculator: 'Calculator',
    rateTable: 'Rate Comparison Table',
    provider: 'Provider',
    appRate: 'App Rate',
    ussdRate: 'USSD Rate',
    fee: 'Fee',
    features: [
      { title: 'Instant Results', desc: 'Calculate cashout fees instantly without any page refresh' },
      { title: 'Compare All', desc: 'Compare all 4 major MFS providers side-by-side easily' },
      { title: 'Up-to-date Rates', desc: 'Latest cashout rates for bKash, Nagad, Rocket & Upay' },
    ],
    faqTitle: 'Frequently Asked Questions',
    faqSubtitle: 'Common questions about MFS cashout charges',
    faqs: [
      { q: 'Which MFS has the lowest cashout charge in Bangladesh?', a: 'Nagad App cashout charge is only 1.25%, the lowest among all MFS providers in Bangladesh. However, Nagad USSD cashout is 1.5%.' },
      { q: 'How is MFS cashout charge calculated?', a: 'MFS cashout charge = Total amount × charge rate. For example, bKash charge on ৳1000 = 1000 × 1.85% = 18.5 ≈ ৳19.' },
      { q: 'Is App or USSD cashout cheaper?', a: 'For Nagad, App cashout (1.25%) is cheaper than USSD (1.5%). For all other MFS providers, App and USSD rates are the same.' },
      { q: 'Can cashout fees change?', a: 'Yes, MFS companies may update their charges from time to time. Check the official app or website of the respective company for the latest rates.' }
    ],
    individualCalc: 'Individual Calculators',
    appRate2: 'App',
    best: 'BEST',
    pay: 'Pay',
    get: 'Get',
  },
  bn: {
    badge: 'বাংলাদেশ MFS চার্জ ক্যালকুলেটর',
    title: 'ক্যাশআউট চার্জ তুলনা করুন',
    subtitle: 'বিকাশ, নগদ, রকেট ও উপায়ের মধ্যে সবচেয়ে সস্তা ক্যাশআউট খুঁজুন',
    method: 'ক্যাশআউট পদ্ধতি',
    app: 'অ্যাপ',
    ussd: 'USSD কোড',
    enterAmount: 'পরিমাণ লিখুন',
    quickSelect: 'দ্রুত নির্বাচন',
    cheapestMsg: (name, fee, amount) => `${name} সবচেয়ে সস্তা — ৳${amount} এর জন্য মাত্র ৳${fee}`,
    calculator: 'ক্যালকুলেটর',
    rateTable: 'রেট তুলনা টেবিল',
    provider: 'প্রোভাইডার',
    appRate: 'অ্যাপ রেট',
    ussdRate: 'USSD রেট',
    fee: 'চার্জ',
    features: [
      { title: 'তাৎক্ষণিক ফলাফল', desc: 'কোনো পেজ রিফ্রেশ ছাড়াই ক্যাশআউট ফি তাৎক্ষণিকভাবে দেখুন' },
      { title: 'সব তুলনা করুন', desc: 'চারটি প্রধান MFS প্রোভাইডার পাশাপাশি সহজেই তুলনা করুন' },
      { title: 'আপডেট রেট', desc: 'বিকাশ, নগদ, রকেট ও উপায়ের সর্বশেষ ক্যাশআউট রেট' },
    ],
    faqTitle: 'সাধারণ জিজ্ঞাসা',
    faqSubtitle: 'MFS ক্যাশআউট চার্জ সম্পর্কে সাধারণ প্রশ্ন',
    faqs: [
      { q: 'বাংলাদেশে কোন MFS এর ক্যাশআউট চার্জ সবচেয়ে কম?', a: 'Nagad App থেকে ক্যাশআউট চার্জ মাত্র ১.২৫%, যা বাংলাদেশের সকল MFS প্রোভাইডারের মধ্যে সর্বনিম্ন। তবে USSD দিয়ে Nagad ক্যাশআউট চার্জ ১.৫%।' },
      { q: 'MFS ক্যাশআউট চার্জ কীভাবে গণনা করা হয়?', a: 'MFS ক্যাশআউট চার্জ = মোট পরিমাণ × চার্জের হার। যেমন ১০০০ টাকায় bKash চার্জ = ১০০০ × ১.৮৫% = ১৮.৫ ≈ ১৯ টাকা।' },
      { q: 'App নাকি USSD কোড দিয়ে ক্যাশআউট সস্তা?', a: 'Nagad এ App দিয়ে ক্যাশআউট (১.২৫%) USSD এর চেয়ে (১.৫%) সস্তা। বাকি সব MFS এ App ও USSD চার্জ একই।' },
      { q: 'ক্যাশআউট ফি কি পরিবর্তন হয়?', a: 'হ্যাঁ, MFS প্রতিষ্ঠানগুলো সময়ে সময়ে তাদের চার্জ পরিবর্তন করতে পারে। সর্বশেষ আপডেট রেট জানতে সংশ্লিষ্ট কোম্পানির অফিসিয়াল অ্যাপ বা ওয়েবসাইট চেক করুন।' }
    ],
    individualCalc: 'আলাদা ক্যালকুলেটর',
    appRate2: 'অ্যাপ',
    best: 'সেরা',
    pay: 'দিতে হবে',
    get: 'পাবেন',
  }
};

export default function ComparisonCalculator() {
  const { lang } = useContext(LangContext);
  const t = translations[lang];

  const [amount, setAmount] = useState('1000');
  const [method, setMethod] = useState('app');
  const [selectedQuick, setSelectedQuick] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);

  const quickAmounts = [1000, 2000, 5000, 10000, 25000];
  const numericAmount = parseFloat(amount) || 0;
  const providers = Object.values(mfsProviders);

  const results = providers.map(p => ({ provider: p, result: calculateCashoutFee(numericAmount, p, method) }));
  const cheapest = numericAmount > 0 ? results.reduce((a, b) => a.result.fee < b.result.fee ? a : b) : null;

  const handleQuick = useCallback((val) => {
    setAmount(val.toString());
    setSelectedQuick(val);
  }, []);

  return (
    <div className="space-y-6">
      <div className="text-center animate-fadeInUp">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/70 text-xs font-bold text-gray-600 mb-3 shadow-sm border border-white/60">
          <Zap size={11} />
          {t.badge}
        </div>
        <h1
          className="font-extrabold text-gray-900 leading-tight px-2"
          style={{ fontSize: 'clamp(1.4rem, 5vw, 2.25rem)' }}
        >
          {t.title}
        </h1>
        <p className="text-gray-500 mt-2 text-sm md:text-base max-w-md mx-auto px-2">
          {t.subtitle}
        </p>
      </div>

      <div className="glass-card rounded-3xl overflow-hidden animate-fadeInUp stagger-1">
        <div className="px-5 pt-5 pb-2">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">{t.method}</p>
          <div className="method-toggle bg-gray-100">
            <button
              className={method === 'app' ? 'active' : ''}
              onClick={() => setMethod('app')}
              style={{ color: method === 'app' ? '#1565C0' : '#888' }}
            >
              <span className="flex items-center justify-center gap-1.5">
                <Smartphone size={13} />
                {t.app}
              </span>
            </button>
            <button
              className={method === 'ussd' ? 'active' : ''}
              onClick={() => setMethod('ussd')}
              style={{ color: method === 'ussd' ? '#1565C0' : '#888' }}
            >
              <span className="flex items-center justify-center gap-1.5">
                <Phone size={13} />
                {t.ussd}
              </span>
            </button>
          </div>
        </div>

        <div className="px-5 py-4">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">{t.enterAmount}</p>
          <div className="glass-card rounded-2xl px-5 py-4 flex items-center gap-3 border-2 border-gray-100">
            <span className="text-3xl font-black text-gray-700">৳</span>
            <input
              type="number"
              value={amount}
              onChange={(e) => { setAmount(e.target.value); setSelectedQuick(null); }}
              className="flex-1 text-3xl font-black bg-transparent border-none outline-none text-gray-900 min-w-0"
              placeholder="0"
            />
          </div>
        </div>

        <div className="px-5 pb-5">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">{t.quickSelect}</p>
          <div className="grid grid-cols-5 gap-2">
            {quickAmounts.map((q) => (
              <button
                key={q}
                onClick={() => handleQuick(q)}
                className={`quick-btn ${selectedQuick === q ? 'selected' : ''}`}
                style={{
                  background: selectedQuick === q ? '#1565C0' : 'rgba(21,101,192,0.08)',
                  color: selectedQuick === q ? 'white' : '#1565C0',
                  borderColor: selectedQuick === q ? '#1565C0' : 'transparent',
                  padding: '8px 4px',
                  fontSize: '12px',
                  whiteSpace: 'nowrap',
                  justifyContent: 'center',
                  width: '100%',
                }}
              >
                {q >= 1000 ? `৳${q / 1000}k` : `৳${q}`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {numericAmount > 0 && (
        <>
          {cheapest && (
            <div
              className="rounded-2xl px-4 py-3 flex items-center gap-3 animate-slideDown"
              style={{ background: `${cheapest.provider.color}15`, border: `1px solid ${cheapest.provider.borderColor}` }}
            >
              <CheckCircle2 size={18} style={{ color: cheapest.provider.color, flexShrink: 0 }} />
              <p className="text-sm font-semibold" style={{ color: cheapest.provider.color }}>
                <strong>{cheapest.provider.name}</strong> {lang === 'bn' ? 'সবচেয়ে সস্তা — ' : 'is cheapest — '}
                {lang === 'bn' ? `৳${numericAmount.toLocaleString()} এর জন্য মাত্র ৳${cheapest.result.fee}` : `only ৳${cheapest.result.fee} for ৳${numericAmount.toLocaleString()}`}
              </p>
            </div>
          )}

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 animate-fadeInUp">
            {results.map(({ provider, result }, i) => {
              const isCheapest = cheapest?.provider.id === provider.id;
              return (
                <Link
                  key={provider.id}
                  href={`/${provider.id}-cashout-calculator`}
                  className={`rounded-2xl overflow-hidden transition-all duration-200 hover:scale-105 hover:shadow-lg stagger-${i + 1}`}
                  style={{
                    background: provider.bgGradient,
                    border: isCheapest ? `2px solid ${provider.color}` : `1px solid ${provider.borderColor}`,
                    boxShadow: isCheapest ? `0 4px 20px ${provider.color}25` : undefined,
                  }}
                >
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="logo-circle" style={{ borderColor: `${provider.color}30`, border: `2px solid ${provider.color}20` }}>
                        <img src={provider.logo} alt={provider.name} />
                      </div>
                      {isCheapest && (
                        <span
                          className="text-[10px] font-extrabold px-2 py-0.5 rounded-full"
                          style={{ background: provider.color, color: 'white' }}
                        >
                          {t.best}
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-bold text-gray-600 mb-1">{provider.name}</p>
                    <p className="text-2xl font-extrabold leading-none" style={{ color: provider.color }}>
                      ৳{result.fee}
                    </p>
                    <p className="text-xs text-gray-500 mt-1 font-medium">{result.rate}% {lang === 'bn' ? 'চার্জ' : 'fee'}</p>
                    <div className="mt-3 pt-3 border-t border-black/5 space-y-1">
                      <p className="text-xs text-gray-500">{t.pay}: <span className="font-bold text-gray-700">৳{result.withFee.toLocaleString()}</span></p>
                      <p className="text-xs text-gray-500">{t.get}: <span className="font-bold text-gray-700">৳{result.withoutFee.toLocaleString()}</span></p>
                    </div>
                  </div>
                  <div
                    className="px-4 py-2 flex items-center justify-between"
                    style={{ background: `${provider.color}12` }}
                  >
                    <span className="text-xs font-bold" style={{ color: provider.color }}>{t.calculator}</span>
                    <ArrowRight size={12} style={{ color: provider.color }} />
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="glass-card rounded-3xl overflow-hidden animate-fadeInUp">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2">
              <BarChart3 size={16} className="text-gray-500" />
              <h2 className="font-bold text-gray-800 text-base">{t.rateTable}</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wide">{t.provider}</th>
                    <th className="px-4 py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wide">{t.appRate}</th>
                    <th className="px-4 py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wide">{t.ussdRate}</th>
                    <th className="px-4 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wide">{t.fee} (৳{numericAmount.toLocaleString()})</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {results.sort((a, b) => a.result.fee - b.result.fee).map(({ provider, result }) => (
                    <tr key={provider.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <div className="logo-circle" style={{ width: 32, height: 32 }}>
                            <img src={provider.logo} alt={provider.name} style={{ padding: 5 }} />
                          </div>
                          <span className="font-semibold text-gray-800">{provider.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="font-bold" style={{ color: provider.color }}>{provider.appRate}%</span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="font-medium text-gray-600">{provider.ussdRate}%</span>
                        <span className="text-xs text-gray-400 ml-1">({provider.ussdCode})</span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className="text-base font-extrabold" style={{ color: provider.color }}>
                          ৳{result.fee}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      <div className="grid sm:grid-cols-3 gap-4 animate-fadeInUp stagger-2">
        {t.features.map((feat, i) => (
          <div key={i} className="glass-card rounded-2xl p-5 text-center">
            <div className="w-10 h-10 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-3 text-gray-600">
              {i === 0 ? <Zap size={20} /> : i === 1 ? <BarChart3 size={20} /> : <Shield size={20} />}
            </div>
            <p className="font-bold text-gray-800 text-sm mb-1">{feat.title}</p>
            <p className="text-xs text-gray-500 leading-relaxed">{feat.desc}</p>
          </div>
        ))}
      </div>

      <div className="glass-card rounded-3xl overflow-hidden animate-fadeInUp stagger-3">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-800 text-base">{t.faqTitle}</h2>
          <p className="text-xs text-gray-500 mt-0.5">{t.faqSubtitle}</p>
        </div>
        <div className="divide-y divide-gray-100">
          {t.faqs.map((faq, i) => (
            <div key={i}>
              <button
                className="w-full text-left px-5 py-4 flex items-start justify-between gap-3 hover:bg-gray-50/50 transition-colors"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <span className="text-sm font-semibold text-gray-800 leading-snug">{faq.q}</span>
                <span className="shrink-0 mt-0.5 text-gray-400">
                  {openFaq === i ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </span>
              </button>
              {openFaq === i && (
                <div className="px-5 pb-4 animate-fadeIn">
                  <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card rounded-3xl p-5 animate-fadeInUp stagger-4">
        <h2 className="font-bold text-gray-800 mb-3 text-base">{t.individualCalc}</h2>
        <div className="grid grid-cols-2 gap-3">
          {providers.map((p) => (
            <Link
              key={p.id}
              href={`/${p.id}-cashout-calculator`}
              className="flex items-center gap-3 p-3 rounded-2xl transition-all duration-200 hover:shadow-md"
              style={{
                background: p.bgGradient,
                border: `1px solid ${p.borderColor}`,
                transform: 'translateZ(0)',
              }}
            >
              <div className="logo-circle" style={{ width: 38, height: 38, border: `2px solid ${p.color}25` }}>
                <img src={p.logo} alt={p.name} style={{ padding: 6 }} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-extrabold truncate" style={{ color: p.color }}>{p.name}</p>
                <p className="text-[10px] text-gray-500 font-medium">{t.appRate2} {p.appRate}%</p>
              </div>
              <ArrowRight size={12} style={{ color: p.color, flexShrink: 0 }} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}