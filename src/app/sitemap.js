import { headers } from 'next/headers';
import { mfsProviders } from '../data/mfsData';

export default async function sitemap() {
  const headersList = await headers();
  const host = headersList.get('host') || '';
  const protocol = headersList.get('x-forwarded-proto') || (host.includes('localhost') ? 'http' : 'https');
  const domain = host ? `${protocol}://${host}` : '/';

  const routes = ['', ...Object.keys(mfsProviders).map(provider => `${provider}-cashout-calculator`)];

  return routes.map((route) => ({
    url: `${domain}${route === '' ? '' : `/${route}`}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1.0 : 0.8,
  }));
}