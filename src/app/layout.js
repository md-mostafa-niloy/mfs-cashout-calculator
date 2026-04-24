import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { LangProvider } from '@/context/LangContext';
import { Montserrat } from 'next/font/google';
import './globals.css';

const montserrat = Montserrat({
  subsets: ['latin'],
  display: 'swap',
});

export const metadata = {
  title: 'MFS Cashout Calculator - bKash, Nagad, Rocket, Upay',
  description: 'Compare cashout charges for all major MFS providers in Bangladesh.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${montserrat.className} antialiased mesh-bg flex flex-col min-h-screen`}>
        <LangProvider>
          <Header />
          <main className="flex-1 max-w-5xl mx-auto w-full px-3 sm:px-4 py-5 md:py-8 mobile-content">
            {children}
          </main>
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}