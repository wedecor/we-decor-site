import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { INDEXABLE_SERVICE_PATHS } from '@/lib/site';
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '@/lib/local-seo/constants';

const SERVICE_COUNT = INDEXABLE_SERVICE_PATHS.filter((p) => p !== '/services/decoration').length;

export const metadata: Metadata = pageMetadata({
  path: '/services',
  title: 'Event Decor Services in Bangalore — From ₹1,500',
  description: `Explore all ${SERVICE_COUNT} event decoration services in Bangalore — garland orders from ₹1,500, birthday decor from ₹3,000, haldi & weddings from ₹5,000. ${GOOGLE_RATING}★ (${GOOGLE_REVIEW_COUNT} reviews).`,
});

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
