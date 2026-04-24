'use client';

import { useContext } from 'react';
import { LangContext } from '../context/LangContext';

const t = {
  en: {
    copyright: '© 2025 MFS Charge Calculator. All rights reserved.',
  },
  bn: {
    copyright: '© ২০২৫ MFS চার্জ ক্যালকুলেটর। সর্বস্বত্ব সংরক্ষিত।',
  }
};

export default function Footer() {
  const { lang } = useContext(LangContext);
  const text = t[lang];

  return (
    <footer className="pb-24 md:pb-0" style={{ borderTop: '1px solid rgba(0,0,0,0.07)', background: 'rgba(248,250,252,0.9)' }}>
      <div className="max-w-5xl mx-auto px-4 py-4 space-y-1.5">
        <p className="text-[11px] text-gray-500 text-center leading-5">
          {lang === 'en' ? (
            <>
              <span className="font-semibold text-gray-600">Disclaimer:</span> This site is not affiliated with bKash, Rocket, Nagad, or Upay. All names and logos are used for informational purposes only. Cashout fees may change — please check the official apps for current rates. Licensed under the{' '}
              <a href="https://www.apache.org/licenses/LICENSE-2.0" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-gray-700 transition-colors">Apache 2.0 License</a>.
            </>
          ) : (
            <>
              <span className="font-semibold text-gray-600">দায়বর্জন:</span> এই সাইটটি bKash, Rocket, Nagad বা Upay-এর সাথে অধিভুক্ত নয়। সকল নাম ও লোগো শুধুমাত্র তথ্যের উদ্দেশ্যে ব্যবহার করা হয়েছে। ক্যাশআউট চার্জ পরিবর্তন হতে পারে — সর্বশেষ রেট জানতে অফিসিয়াল অ্যাপ দেখুন।{' '}
              <a href="https://www.apache.org/licenses/LICENSE-2.0" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-gray-700 transition-colors">Apache 2.0 লাইসেন্স</a>-এর অধীনে প্রকাশিত।
            </>
          )}
        </p>
        <p className="text-[10px] text-gray-400 text-center">{text.copyright}</p>
      </div>
    </footer>
  );
}