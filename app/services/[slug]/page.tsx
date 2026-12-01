import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import SchemaScript from '@/components/seo/SchemaScript';
import DecorationServicePage, {
  decorationServiceCrumbs,
} from '@/components/services/DecorationServicePage';
import { siteBreadcrumbsToSchemaItems } from '@/components/seo/SiteBreadcrumbs';
import { absoluteUrl, pageMetadata } from '@/lib/metadata';
import { buildServiceDetailGraph, withBreadcrumb } from '@/lib/schema';
import {
  DECORATION_SERVICE_SLUGS,
  getDecorationServicePage,
} from '@/lib/services/decoration-service-pages';
import { HALDI_PACKAGES } from '@/lib/content/haldi-packages';

type PageProps = { params: Promise<{ slug: string }> };

/** Cannibalized legacy slugs — always 301 to the canonical service page. */
const REDIRECTED_SLUGS: Record<string, string> = {
  'birthday-home-decoration': '/services/birthday-decoration',
  'haldi-backdrop-decor': '/services/haldi-decoration',
  'wedding-stage-decor': '/services/wedding-setup',
};

export function generateStaticParams() {
  return DECORATION_SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (REDIRECTED_SLUGS[slug]) {
    return pageMetadata({
      path: REDIRECTED_SLUGS[slug],
      title: 'Redirecting',
      description: 'This page has moved.',
      noindex: true,
    });
  }
  const config = getDecorationServicePage(slug);
  if (!config) return { title: 'Service Not Found' };

  return pageMetadata({
    path: `/services/${slug}`,
    title: config.title,
    description: config.description,
    ogImage: config.ogImage,
  });
}

export default async function DecorationServiceRoute({ params }: PageProps) {
  const { slug } = await params;
  const target = REDIRECTED_SLUGS[slug];
  if (target) permanentRedirect(target);

  const config = getDecorationServicePage(slug);
  if (!config) notFound();

  const haldiPrices = slug === 'haldi-decoration' ? HALDI_PACKAGES.map((p) => p.priceFrom) : [];

  return (
    <>
      <SchemaScript
        data={withBreadcrumb(
          buildServiceDetailGraph({
            name: config.title,
            description: config.description,
            path: `/services/${config.slug}`,
            serviceType: config.serviceType,
            serviceId: config.coreServiceId ?? slug,
            image: absoluteUrl(config.ogImage),
            faqs: config.faqs,
            includeServiceFaq: !config.faqs?.length,
          }),
          siteBreadcrumbsToSchemaItems(decorationServiceCrumbs(config))
        )}
      />
      {haldiPrices.length > 0 ? (
        <SchemaScript
          data={{
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: config.title,
            url: absoluteUrl(`/services/${config.slug}`),
            offers: {
              '@type': 'AggregateOffer',
              priceCurrency: 'INR',
              lowPrice: Math.min(...haldiPrices),
              highPrice: Math.max(...haldiPrices),
              offerCount: HALDI_PACKAGES.length,
              offers: HALDI_PACKAGES.map((pkg) => ({
                '@type': 'Offer',
                name: pkg.name,
                priceCurrency: 'INR',
                price: pkg.priceFrom,
                url: absoluteUrl(`/services/${config.slug}`),
              })),
            },
          }}
        />
      ) : null}
      <DecorationServicePage config={config} />
    </>
  );
}
