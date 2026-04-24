import { headers } from 'next/headers';
import ComparisonCalculator from '../components/ComparisonCalculator';

export async function generateMetadata() {
  const headersList = await headers();
  const host = headersList.get('host') || '';
  const protocol = headersList.get('x-forwarded-proto') || (host.includes('localhost') ? 'http' : 'https');
  const domain = host ? `${protocol}://${host}` : '';

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "MFS Cashout Calculator Bangladesh",
    "description": "Compare cashout charges for all major MFS providers in Bangladesh. Calculate bKash, Nagad, Rocket, and Upay cashout fees instantly.",
    "url": `${domain}/`,
    "provider": {
      "@type": "Organization",
      "name": "Visernic Limited"
    }
  };

  return {
    title: 'MFS Cashout Calculator - bKash, Nagad, Rocket, Upay Charge',
    description: 'Compare cashout charges for all major MFS providers in Bangladesh. Calculate bKash, Nagad, Rocket, and Upay cashout fees instantly.',
    keywords: 'MFS calculator, bKash cashout charge, Nagad cashout charge, Rocket cashout fee, Upay charge, Bangladesh MFS, cashout calculator',
    authors: [{ name: 'Mostafa Niloy' }],
    creator: 'Visernic Limited',
    publisher: 'Mostafa Niloy',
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
      title: 'MFS Cashout Calculator - bKash, Nagad, Rocket, Upay',
      description: 'Compare cashout charges for all major MFS providers in Bangladesh. Calculate fees instantly.',
      url: `${domain}/`,
      siteName: 'MFS Charge Calculator',
      images: [
        {
          url: '/seo-image.png',
          width: 1200,
          height: 630,
          alt: 'MFS Cashout Calculator Bangladesh',
        },
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'MFS Cashout Calculator - Compare Charges Instantly',
      description: 'Calculate bKash, Nagad, Rocket, and Upay cashout fees instantly.',
      images: ['/seo-image.png'],
    },
    alternates: {
      canonical: `${domain}/`,
    },
  };
}

export default function Home() {
  return <ComparisonCalculator />;
}