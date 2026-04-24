import { notFound } from 'next/navigation';
import Calculator from '../../components/Calculator';
import { mfsProviders } from '../../data/mfsData';

export function generateStaticParams() {
  return Object.keys(mfsProviders).map((provider) => ({
    slug: `${provider}-cashout-calculator`,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const providerId = slug.replace('-cashout-calculator', '');
  const provider = mfsProviders[providerId];
  
  if (!provider) {
    return { title: 'Not Found' };
  }
  
  return {
    title: provider.seoTitle,
    description: provider.seoDescription,
  };
}

export default async function ProviderPage({ params }) {
  const { slug } = await params;
  const providerId = slug.replace('-cashout-calculator', '');
  const provider = mfsProviders[providerId];

  if (!provider) {
    notFound();
  }

  return <Calculator provider={provider} />;
}