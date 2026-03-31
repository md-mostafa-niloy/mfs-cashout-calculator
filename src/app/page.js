import Hero from './components/Hero';
import VideoSection from './components/VideoSection';
import Introduction from './components/Introduction';
import Tutorial from './components/Tutorial';
import PromoCodeSection from './components/PromoCodeSection';
import CardComparison from './components/CardComparison';
import FeeStructure from './components/FeeStructure';
import Reviews from './components/Reviews';

export const metadata = {
  title: 'RedotPay Promo Code & Crypto Card Deals | Claim $10 USD Bonus',
  description: 'Get the latest RedotPay promo codes and referral deals. Use code kzfx8 to claim your $10 USD sign-up bonus, get 20% off your crypto card, and spend crypto globally.',
  keywords: 'RedotPay, RedotPay promo code, RedotPay referral code, crypto card, virtual crypto card, physical crypto card, RedotPay bonus, kzfx8, cryptocurrency payment',
  authors: [{ name: 'RedotPay Deals' }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'RedotPay Promo Code & Crypto Card Deals | Claim $10 USD Bonus',
    description: 'Get the latest RedotPay promo codes and referral deals. Use code kzfx8 to claim your $10 USD sign-up bonus, get 20% off your crypto card, and spend crypto globally.',
    url: 'https://redotpay.visernic.info',
    siteName: 'RedotPay Deals',
    images: [
      {
        url: '/seo.png',
        width: 1200,
        height: 630,
        alt: 'RedotPay Promo Codes and Deals',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RedotPay Promo Code & Crypto Card Deals | Claim $10 USD Bonus',
    description: 'Get the latest RedotPay promo codes and referral deals. Use code kzfx8 to claim your $10 USD sign-up bonus, get 20% off your crypto card, and spend crypto globally.',
    images: ['/seo.png'],
  },
  alternates: {
    canonical: 'https://redotpay.visernic.info',
  },
};

export default function Home() {
  return (
    <main>
      <Hero />
      <VideoSection />
      <Introduction />
      <Tutorial />
      <PromoCodeSection />
      <CardComparison />
      <FeeStructure />
      <Reviews />
    </main>
  );
}