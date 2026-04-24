'use client';

import { useContext, useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiHome, FiSmartphone, FiGlobe } from 'react-icons/fi';
import { LangContext } from '../context/LangContext';

const navItems = [
  { path: '/', label: { en: 'Home', bn: 'হোম' }, shortLabel: 'HOME', color: '#16a34a', activeBg: 'rgba(22,163,74,0.08)' },
  { path: '/bkash-cashout-calculator', label: { en: 'bKash', bn: 'বিকাশ' }, shortLabel: 'BKASH', color: '#E2136E', activeBg: 'rgba(226,19,110,0.08)', logo: '/bkash.png' },
  { path: '/nagad-cashout-calculator', label: { en: 'Nagad', bn: 'নগদ' }, shortLabel: 'নগদ', color: '#E84E0F', activeBg: 'rgba(232,78,15,0.08)', logo: '/Nagad.png' },
  { path: '/rocket-cashout-calculator', label: { en: 'Rocket', bn: 'রকেট' }, shortLabel: 'ROCKET', color: '#7B2D8B', activeBg: 'rgba(123,45,139,0.08)', logo: '/rocket.png' },
  { path: '/upay-cashout-calculator', label: { en: 'Upay', bn: 'উপায়' }, shortLabel: 'UPAY', color: '#1565C0', activeBg: 'rgba(21,101,192,0.08)', logo: '/upay.png' }
];

const t = {
  en: {
    siteTitle: 'MFS Charge',
    siteSubtitle: 'Calculator',
    switchLang: 'বাংলা',
  },
  bn: {
    siteTitle: 'MFS চার্জ',
    siteSubtitle: 'ক্যালকুলেটর',
    switchLang: 'English',
  }
};

export default function Header() {
  const pathname = usePathname();
  const { lang, setLang } = useContext(LangContext);
  const activeNav = navItems.find(n => n.path === pathname) || navItems[0];
  const text = t[lang];

  const handleLogoClick = (e) => {
    e.preventDefault();
    if (typeof window !== 'undefined') {
      window.location.href = '/';
      window.location.reload(true);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full">
        <div className="bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.04)] transition-all duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-14 md:h-16 lg:h-18 gap-2 md:gap-4">
              
              <a 
                href="/" 
                onClick={handleLogoClick}
                className="flex items-center gap-2 md:gap-3 group shrink-0 transition-transform active:scale-95"
              >
                <div
                  className="w-9 h-9 md:w-10 md:h-10 rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-all duration-300"
                  style={{ background: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)' }}
                >
                  <FiSmartphone className="text-white text-lg md:text-xl" />
                </div>
                <div className="flex flex-col">
                  <span className="font-black text-gray-900 text-sm md:text-base lg:text-lg tracking-tight leading-none uppercase">
                    {text.siteTitle}
                  </span>
                  <span className="text-[10px] md:text-xs text-gray-400 font-bold tracking-widest leading-none mt-1">
                    {text.siteSubtitle}
                  </span>
                </div>
              </a>

              <nav className="hidden md:flex items-center gap-1 lg:gap-2 flex-1 justify-center px-4">
                {navItems.map((item) => {
                  const isActive = pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      href={item.path}
                      className="flex items-center gap-2 px-3 lg:px-4 py-2 rounded-xl font-bold text-xs lg:text-sm transition-all duration-200 hover:bg-gray-50 whitespace-nowrap"
                      style={{ 
                        background: isActive ? item.activeBg : 'transparent', 
                        color: isActive ? item.color : '#64748b' 
                      }}
                    >
                      {item.logo ? (
                        <div className="w-5 h-5 rounded-full overflow-hidden bg-white flex items-center justify-center shadow-sm shrink-0 border border-gray-50">
                          <img src={item.logo} alt="" className="w-full h-full object-contain p-0.5" />
                        </div>
                      ) : (
                        <FiHome className="text-base" />
                      )}
                      <span className="tracking-wide uppercase">{item.label[lang]}</span>
                    </Link>
                  );
                })}
              </nav>

              <div className="flex items-center gap-2 md:gap-3 shrink-0">
                <button
                  onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
                  className="flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-xl text-[11px] md:text-xs font-black border border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 transition-all active:scale-95 shadow-sm whitespace-nowrap uppercase tracking-tighter"
                  style={{ color: '#475569' }}
                >
                  <FiGlobe className="text-sm md:text-base" />
                  {text.switchLang}
                </button>
                
                <div
                  className="md:hidden flex items-center justify-center h-8 px-3 rounded-lg text-[10px] font-black uppercase tracking-widest"
                  style={{ background: activeNav.activeBg, color: activeNav.color }}
                >
                  {activeNav.shortLabel}
                </div>
              </div>

            </div>
          </div>
        </div>
      </header>

      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 px-2 pb-2 pointer-events-none"
      >
        <div 
          className="bg-white/90 backdrop-blur-2xl border border-gray-200/50 shadow-[0_-8px_30px_rgba(0,0,0,0.08)] rounded-2xl flex items-center justify-around py-2 px-1 pointer-events-auto"
        >
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className="flex flex-col items-center gap-1 flex-1 py-1 transition-all"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 border border-transparent"
                  style={{ 
                    background: isActive ? item.activeBg : 'transparent',
                    borderColor: isActive ? 'rgba(0,0,0,0.03)' : 'transparent',
                    transform: isActive ? 'translateY(-2px)' : 'none'
                  }}
                >
                  {item.logo ? (
                    <div className="w-7 h-7 rounded-full overflow-hidden bg-white shadow-sm flex items-center justify-center p-1">
                      <img src={item.logo} alt="" className="w-full h-full object-contain" />
                    </div>
                  ) : (
                    <FiHome className="text-xl" style={{ color: isActive ? item.color : '#94a3b8' }} />
                  )}
                </div>
                <span
                  className="text-[9px] font-black tracking-tighter leading-none uppercase"
                  style={{ color: isActive ? item.color : '#94a3b8' }}
                >
                  {item.label[lang]}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}