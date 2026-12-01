import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  path: '/services',
  title: 'Event Decor Services in Bangalore — From ₹1,500',
  description:
    'Explore all 25 event decoration services in Bangalore — birthday & balloon decor from ₹3,000, haldi & wedding stage setups from ₹5,000. 4.9★ rated.',
});

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
