import Image from 'next/image';
import Link from 'next/link';
import { CONTACT } from '@/lib/contact';
import { getStartingPriceForServiceSlug, PRICING_SUMMARY } from '@/lib/content/pricing-tiers';
import type { DecorationServicePageConfig } from '@/lib/services/decoration-service-pages';
import TrackedWhatsAppLink from '@/components/analytics/TrackedWhatsAppLink';
import TrackedPhoneLink from '@/components/analytics/TrackedPhoneLink';
import SiteBreadcrumbs from '@/components/seo/SiteBreadcrumbs';
import CoreExploreLinks from '@/components/seo/CoreExploreLinks';
import { getServiceLocalitiesFor, RELATED_DECORATION_SERVICES } from '@/lib/seo/internal-links';
import type { ExploreLink } from '@/lib/seo/core-explore-links';
import { SERVICE_PAGE_FAQS } from '@/lib/content/service-faq';
import { BLOG_POSTS } from '@/lib/content/blog-posts';
import { workForService } from '@/app/(site)/_data/work-images';
import { diversifyWorkImages, workTiles } from '@/lib/work-tiles';
import LocationGallery from '@/components/LocationGallery';
import NikahValimaExtras from '@/components/services/NikahValimaExtras';
import RoomNikahSection from '@/components/services/RoomNikahSection';
import GarlandPriceSection from '@/components/services/GarlandPriceSection';
import HowWeWorkAndCancellation from '@/components/services/HowWeWorkAndCancellation';
import HaldiPackagesSection from '@/components/services/HaldiPackagesSection';
import ServiceReviewProof from '@/components/services/ServiceReviewProof';
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT, REPLY_PROMISE } from '@/lib/local-seo/constants';

const GOOGLE_MAPS_REVIEWS_URL = 'https://www.google.com/maps?cid=13638941846970428801';

/**
 * Occasions and venues were rows of pill chips — decoration standing in for
 * information. A separated inline list says the same thing and reads as text.
 */
const INLINE_LIST =
  'flex flex-wrap gap-x-5 gap-y-2 list-none p-0 m-0 text-sm text-lux-secondary ' +
  "[&>li:not(:last-child)]:after:content-['·'] [&>li:not(:last-child)]:after:ml-5 " +
  '[&>li:not(:last-child)]:after:text-lux-gold/40';

type Props = {
  config: DecorationServicePageConfig;
};

/** Mirrors the trail this template renders, for the page's BreadcrumbList node. */
export function decorationServiceCrumbs(config: { title: string; slug: string }) {
  const shortName = config.title
    .replace(/\s*—.*$/, '')
    .replace(/\s+in\s+(Bangalore|Bengaluru)$/i, '');
  return [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    {
      name: shortName,
      href: `/services/${config.slug}`,
    },
  ];
}

const DEFAULT_WHY_CHOOSE = [
  {
    title: 'Editorial styling',
    text: 'Palettes, florals, and proportions composed like a couture set — never catalogue clutter.',
  },
  {
    title: 'Venue intelligence',
    text: 'Apartments, terraces, clubhouses, and banquet halls across Bengaluru — sized and timed correctly.',
  },
  {
    title: 'Calm delivery',
    text: 'Early installs, discreet teardown, and one coordinator from quote to celebration.',
  },
] as const;

function idealOccasionsFor(config: DecorationServicePageConfig): string[] {
  if (config.idealOccasions?.length) return config.idealOccasions;
  const t = config.serviceType.toLowerCase();
  if (t.includes('haldi'))
    return ['Home haldi', 'Terrace mornings', 'Pre-wedding brunches', 'Intimate family gatherings'];
  if (t.includes('birthday'))
    return ['Milestone birthdays', 'Kids celebrations', 'Surprise home decor', 'Clubhouse parties'];
  if (t.includes('wedding') || t.includes('engagement'))
    return ['Engagement stages', 'Reception styling', 'Mandap accents', 'Couple photography zones'];
  if (t.includes('corporate'))
    return ['Brand launches', 'Award evenings', 'Team celebrations', 'Executive dinners'];
  return [
    'Family celebrations',
    'Festive gatherings',
    'Photo-ready moments',
    'Private venue styling',
  ];
}

function faqsFor(config: DecorationServicePageConfig) {
  if (config.faqs?.length) {
    return config.faqs.map((f) => ({ q: f.question, a: f.answer }));
  }
  return SERVICE_PAGE_FAQS.map((faq) => ({ q: faq.question, a: faq.answer }));
}

function relatedFor(config: DecorationServicePageConfig, servicePath: string): ExploreLink[] {
  if (config.relatedHrefs?.length) {
    return config.relatedHrefs.map((href) => {
      const known = RELATED_DECORATION_SERVICES.find((s) => s.href === href);
      if (known) return { href: known.href, label: known.label };
      return {
        href,
        label: href
          .replace('/services/', '')
          .split('-')
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' '),
      };
    });
  }
  return RELATED_DECORATION_SERVICES.filter((s) => s.href !== servicePath)
    .slice(0, 8)
    .map((s) => ({
      href: s.href,
      label: s.label,
    }));
}

export default function DecorationServicePage({ config }: Props) {
  const whatsappHref = CONTACT.waUrl(config.waPrefill);
  const phoneHref = `tel:${CONTACT.PRIMARY_NUMBER}`;
  const startingPrice = getStartingPriceForServiceSlug(config.slug);
  const occasions = idealOccasionsFor(config);
  const source = `service:${config.slug}`;
  const servicePath = `/services/${config.slug}`;
  const relatedServices = relatedFor(config, servicePath);
  const serviceLocalities = getServiceLocalitiesFor(servicePath);
  const whyChoose = config.whyChoose ?? DEFAULT_WHY_CHOOSE;
  const faqs = faqsFor(config);
  const compact = config.compact;
  const servicePhotos = workForService(config.slug);
  // When a page lists its photos, show only those: every listed photo was checked by eye.
  const orderedPhotos = compact?.galleryOrder?.length
    ? servicePhotos
        .filter((p) => compact.galleryOrder!.includes(p.file))
        .sort((a, b) => {
          const ai = compact.galleryOrder!.indexOf(a.file);
          const bi = compact.galleryOrder!.indexOf(b.file);
          return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
        })
        .slice(0, 8)
    : diversifyWorkImages(servicePhotos).slice(0, 8);
  const rawWorkPhotos = workTiles(orderedPhotos);
  const workPhotos = rawWorkPhotos.map((tile, idx) => {
    const angleMatch = tile.alt.match(/—\s*(wide stage view|floral detail[^—]*|full venue setup)/i);
    const angleLabel = angleMatch
      ? angleMatch[1]
          .replace(/wide stage view/i, 'Wide view')
          .replace(/floral detail.*/i, 'Floral detail')
          .replace(/full venue setup/i, 'Full setup')
      : undefined;
    const short = tile.alt
      .replace(/\s+by\s+We Decor.*$/i, '')
      .replace(/\s+in\s+(Bangalore|Bengaluru).*$/i, '')
      .replace(/\s*—\s*(wide stage view|floral detail.*|full venue setup).*$/i, '')
      .trim();
    const areaSuffix = tile.href ? tile.caption.match(/\bin\s+(.+)$/i)?.[1] : undefined;
    const parts = [short || tile.caption];
    if (areaSuffix && !parts[0].toLowerCase().includes(areaSuffix.toLowerCase())) {
      parts.push(areaSuffix);
    }
    if (angleLabel) {
      parts.push(angleLabel);
    } else if (rawWorkPhotos.some((other, j) => j < idx && other.alt === tile.alt)) {
      parts.push(`View ${idx + 1}`);
    }
    return { ...tile, caption: parts.join(' · ') };
  });

  if (compact) {
    return (
      <article className="bg-lux-bg text-lux-ivory" data-has-sticky-wa>
        {/* 1. Hero */}
        <section className="relative min-h-[72vh] md:min-h-[76vh] flex items-end overflow-hidden pt-[var(--nav-height)]">
          <Image
            src={config.ogImage}
            alt={`${config.headline} — event decoration by We Decor in Bangalore`}
            fill
            priority
            className="object-cover object-center lux-image-cinematic"
            sizes="100vw"
            quality={75}
          />
          <div className="absolute inset-0 lux-overlay-gradient" aria-hidden />
          <div className="absolute inset-0 lux-hero-cinematic-side opacity-85" aria-hidden />
          <div className="absolute inset-0 lux-hero-vignette" aria-hidden />

          <div className="relative z-10 w-full lux-container pb-14 md:pb-20">
            <SiteBreadcrumbs
              className="mb-6 text-lux-muted/90"
              items={decorationServiceCrumbs(config)}
            />
            <p className="lux-eyebrow mb-4">{config.eyebrow}</p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-[3.5rem] font-light leading-[1.12] max-w-3xl tracking-tight">
              {config.headline}
            </h1>
            <p className="mt-5 text-lg md:text-xl text-lux-muted max-w-2xl leading-relaxed">
              {config.subheadline}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <TrackedWhatsAppLink
                href={whatsappHref}
                source={source}
                target="_blank"
                rel="noopener noreferrer"
                className="lux-btn-primary"
              >
                WhatsApp for a quote
              </TrackedWhatsAppLink>
              <Link href="/contact" className="lux-btn-secondary">
                Enquire online
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-lux-muted">
              <p>
                From{' '}
                <span className="text-lux-gold font-medium">
                  ₹{startingPrice.toLocaleString('en-IN')}
                </span>
              </p>
              <span className="opacity-40" aria-hidden>
                ·
              </span>
              <a
                href={GOOGLE_MAPS_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lux-ivory underline decoration-lux-gold/60 underline-offset-4 hover:text-lux-gold transition-colors"
              >
                {GOOGLE_RATING}★ · {GOOGLE_REVIEW_COUNT} Google reviews
              </a>
            </div>
          </div>
        </section>

        {/* 2. Real gallery for this event (max 8; hidden if 0) */}
        {workPhotos.length > 0 ? (
          <section className="lux-section-tight bg-lux-bg">
            <div className="lux-container">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                <div>
                  <p className="lux-eyebrow mb-3">Recent work</p>
                  <h2 className="lux-heading-sm">{config.serviceType} photos from Bangalore</h2>
                </div>
                <Link
                  href="/gallery"
                  className="text-lux-gold text-sm font-medium hover:underline shrink-0"
                >
                  Full gallery →
                </Link>
              </div>
              <LocationGallery
                items={workPhotos}
                source={`service_gallery:${config.slug}`}
                priorityCount={4}
              />
            </div>
          </section>
        ) : null}

        {/* 3. What we set up */}
        <section className="lux-section-tight lux-section-alt border-y border-white/[0.06]">
          <div className="lux-container">
            <p className="lux-eyebrow mb-3">Included in a setup</p>
            <h2 className="lux-heading-sm mb-10">What we set up</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {compact.whatWeSetUp.map((item) => (
                <div key={item.label} className="lux-surface p-6">
                  <h3 className="font-display text-xl text-lux-ivory mb-2">{item.label}</h3>
                  <p className="text-sm text-lux-muted leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Packages */}
        <section className="lux-section-tight bg-lux-bg">
          <div className="lux-container">
            <p className="lux-eyebrow mb-3">Pricing</p>
            <h2 className="lux-heading-sm mb-10">Packages</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {compact.packages.map((pkg) => (
                <div key={pkg.name} className="lux-surface p-6 flex flex-col">
                  <h3 className="font-display text-2xl text-lux-ivory">{pkg.name}</h3>
                  <p className="mt-2 text-lux-gold font-medium text-sm">{pkg.priceLabel}</p>
                  <ul className="mt-5 space-y-2.5 text-sm text-lux-muted list-disc pl-5">
                    {pkg.inclusions.map((inc) => (
                      <li key={inc}>{inc}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Recent setup */}
        <section className="lux-section-tight lux-section-alt border-y border-white/[0.06]">
          <div className="lux-container lux-measure">
            {compact.recentSetup ? (
              <>
                <p className="lux-eyebrow mb-3">Recent setup</p>
                <h2 className="lux-heading-sm mb-4">{compact.recentSetup.areaAndDate}</h2>
                <p className="text-base md:text-lg text-lux-muted leading-relaxed">
                  {compact.recentSetup.summary}
                </p>
              </>
            ) : (
              <p className="lux-eyebrow mb-3">Reviews</p>
            )}
            <p className={compact.recentSetup ? 'mt-6' : undefined}>
              <a
                href={GOOGLE_MAPS_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lux-gold text-sm font-medium hover:underline"
              >
                Read our {GOOGLE_REVIEW_COUNT} Google reviews →
              </a>
            </p>
          </div>
        </section>

        {/* 6. How booking works */}
        <section className="lux-section-tight bg-lux-bg">
          <div className="lux-container lux-measure">
            <p className="lux-eyebrow mb-3">Process</p>
            <h2 className="lux-heading-sm mb-8">How booking works</h2>
            <ol className="space-y-4 list-none p-0 m-0">
              {compact.bookingSteps.map((step, i) => (
                <li key={step} className="lux-surface px-6 py-4 flex items-baseline gap-4">
                  <span className="font-display text-xl text-lux-gold shrink-0">0{i + 1}</span>
                  <span className="text-sm md:text-base text-lux-ivory">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 7. FAQ */}
        <section className="lux-section-tight lux-section-alt border-y border-white/[0.06]">
          <div className="lux-container lux-measure">
            <p className="lux-eyebrow mb-3">FAQ</p>
            <h2 className="lux-heading-sm mb-10">Common questions</h2>
            <div className="space-y-3">
              {faqs.slice(0, 5).map((faq) => (
                <details key={faq.q} className="lux-surface group">
                  <summary className="cursor-pointer list-none px-6 py-5 font-medium text-lux-ivory flex justify-between items-center gap-4">
                    {faq.q}
                    <span className="text-lux-gold text-lg group-open:rotate-45 transition-transform duration-200">
                      +
                    </span>
                  </summary>
                  <p className="px-6 pb-5 text-sm text-lux-muted leading-relaxed -mt-1">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <ServiceReviewProof slug={config.slug} />

        {/* 8. Final CTA + 3-4 related services */}
        <section className="lux-section bg-lux-bg" id="contact">
          <div className="lux-container lux-measure">
            <div className="lux-panel p-10 md:p-14 text-center">
              <p className="lux-eyebrow mb-4">Book your date</p>
              <h2 className="lux-heading-sm mb-5">Send your date and venue photo</h2>
              <p className="text-lux-muted leading-relaxed max-w-lg mx-auto">
                Message us on WhatsApp with your event date, area, and guest count for a fixed
                quote.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                <TrackedWhatsAppLink
                  href={whatsappHref}
                  source={source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lux-btn-primary"
                >
                  Chat on WhatsApp
                </TrackedWhatsAppLink>
                <TrackedPhoneLink href={phoneHref} source={source} className="lux-btn-secondary">
                  Call {CONTACT.displayNumbers[0]}
                </TrackedPhoneLink>
              </div>
              <div className="mt-10 pt-8 border-t border-white/[0.08]">
                <p className="text-xs uppercase tracking-[0.18em] text-lux-muted mb-4">
                  Related services
                </p>
                <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 list-none p-0 m-0 text-sm">
                  {relatedServices.slice(0, 4).map((rel) => (
                    <li key={rel.href}>
                      <Link href={rel.href} className="text-lux-gold hover:underline">
                        {rel.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <NikahValimaExtras slug={config.slug} />
        <RoomNikahSection slug={config.slug} />
        <GarlandPriceSection slug={config.slug} />
        <HowWeWorkAndCancellation />
        <HaldiPackagesSection slug={config.slug} />

        <div className="fixed bottom-0 inset-x-0 z-40 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:hidden bg-lux-bg/96 border-t border-white/[0.06]">
          <div className="grid grid-cols-2 gap-3">
            <TrackedPhoneLink
              href={`tel:${CONTACT.primary.phone}`}
              source={`${source}_sticky_call`}
              aria-label={`Call ${CONTACT.primary.display}`}
              className="lux-btn-secondary flex w-full items-center justify-center gap-2 px-3 py-3.5 text-center text-sm"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              Call now
            </TrackedPhoneLink>
            <TrackedWhatsAppLink
              href={whatsappHref}
              source={`${source}_sticky_bar`}
              target="_blank"
              rel="noopener noreferrer"
              className="lux-btn-primary flex w-full items-center justify-center px-3 py-3.5 text-center text-sm"
            >
              WhatsApp quote
            </TrackedWhatsAppLink>
          </div>
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </article>
    );
  }
  const isLongForm = Boolean(
    config.styles?.length ||
    config.included?.length ||
    config.pricingOverview ||
    config.budgetConsiderations ||
    config.howWeCustomize?.length ||
    config.popularDecorationOptions?.length ||
    config.themes?.length ||
    (config.faqs && config.faqs.length >= 6)
  );

  return (
    <article className="bg-lux-bg text-lux-ivory" data-has-sticky-wa>
      {/* Hero */}
      <section className="relative min-h-[78vh] md:min-h-[82vh] flex items-end overflow-hidden pt-[var(--nav-height)]">
        <Image
          src={config.ogImage}
          alt={`${config.headline} — event decoration by We Decor in Bangalore`}
          fill
          priority
          className="object-cover object-center lux-image-cinematic"
          sizes="100vw"
          quality={75}
        />
        <div className="absolute inset-0 lux-overlay-gradient" aria-hidden />
        <div className="absolute inset-0 lux-hero-cinematic-side opacity-85" aria-hidden />
        <div className="absolute inset-0 lux-hero-vignette" aria-hidden />

        <div className="relative z-10 w-full lux-container pb-16 md:pb-24">
          <SiteBreadcrumbs
            className="mb-6 text-lux-muted/90"
            items={decorationServiceCrumbs(config)}
          />
          <p className="lux-eyebrow mb-4">{config.eyebrow}</p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-[3.5rem] font-light leading-[1.12] max-w-3xl tracking-tight">
            {config.headline}
          </h1>
          <p className="mt-6 text-lg md:text-xl text-lux-muted max-w-2xl leading-relaxed">
            {config.subheadline}
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <TrackedWhatsAppLink
              href={whatsappHref}
              source={source}
              target="_blank"
              rel="noopener noreferrer"
              className="lux-btn-primary"
            >
              WhatsApp for a quote
            </TrackedWhatsAppLink>
            <Link href="/contact" className="lux-btn-secondary">
              Enquire online
            </Link>
          </div>
          <p className="mt-6 text-sm text-lux-muted">
            Starting from{' '}
            <span className="text-lux-gold font-medium">
              ₹{startingPrice.toLocaleString('en-IN')}
            </span>{' '}
            —{' '}
            <Link
              href="/pricing"
              className="underline decoration-lux-gold/60 underline-offset-4 hover:text-lux-ivory transition-colors"
            >
              see all prices
            </Link>
          </p>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-sm text-lux-muted">
            {config.trustSignals.map((signal) => (
              <li key={signal} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-lux-gold/80" aria-hidden />
                {signal.includes('Google reviews') ? (
                  <a
                    href={GOOGLE_MAPS_REVIEWS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-lux-gold/60 underline-offset-4 hover:text-lux-gold transition-colors"
                  >
                    {signal}
                  </a>
                ) : (
                  signal
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Service overview */}
      <section className="relative z-20 -mt-10 md:-mt-16 px-6">
        <div className="lux-container">
          <div className="lux-panel p-8 md:p-12 grid lg:grid-cols-12 gap-10 md:gap-14">
            <div className="lg:col-span-4">
              <h2 className="lux-heading-sm">{config.storyTitle}</h2>
              <p className="lux-eyebrow mt-5 text-lux-muted normal-case tracking-normal text-sm">
                We Decor Events · Bengaluru
              </p>
            </div>
            <div className="lg:col-span-8 space-y-6 text-lg text-lux-muted leading-relaxed">
              {config.storyParagraphs.map((para) => (
                <p key={para.slice(0, 48)}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="lux-section bg-lux-bg">
        <div className="lux-container">
          <p className="lux-eyebrow mb-3">
            {config.whyChooseUsEyebrow ?? 'Why families choose us'}
          </p>
          <h2 className="lux-heading-sm mb-14 md:mb-16 max-w-2xl ">
            {isLongForm
              ? `Why choose We Decor for ${config.serviceType.toLowerCase()}`
              : 'A studio approach to celebration design'}
          </h2>
          <div className="grid md:grid-cols-3 gap-8 md:gap-10">
            {whyChoose.map((item, i) => (
              <div key={item.title} className="text-center md:text-left">
                <span className="font-display text-4xl text-lux-gold/25">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 font-display text-xl text-lux-ivory">{item.title}</h3>
                <p className="mt-3 text-sm text-lux-muted leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Decoration styles */}
      {config.styles?.length ? (
        <section className="lux-section lux-section-alt border-y border-white/[0.06]">
          <div className="lux-container">
            <p className="lux-eyebrow mb-3">Styles</p>
            <h2 className="lux-heading-sm mb-14 md:mb-16">Decoration styles</h2>
            <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
              {config.styles.map((item, index) => (
                <div
                  key={item.title}
                  className="lux-surface p-8 md:p-10 hover:border-lux-gold/20 transition-colors duration-300"
                >
                  <span className="text-lux-gold/60 text-xs tracking-lux uppercase">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 font-display text-xl md:text-2xl text-lux-ivory">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm text-lux-muted leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="lux-section lux-section-alt border-y border-white/[0.06]">
          <div className="lux-container">
            <p className="lux-eyebrow mb-3">The experience</p>
            <h2 className="lux-heading-sm mb-14 md:mb-16">What we bring to your event</h2>
            <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
              {config.highlights.map((item, index) => (
                <div
                  key={item.title}
                  className="lux-surface p-8 md:p-10 hover:border-lux-gold/20 transition-colors duration-300"
                >
                  <span className="text-lux-gold/60 text-xs tracking-lux uppercase">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 font-display text-xl md:text-2xl text-lux-ivory">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm text-lux-muted leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Highlights as "what's distinctive" when styles already shown */}
      {config.styles?.length ? (
        <section className="lux-section bg-lux-bg">
          <div className="lux-container">
            <p className="lux-eyebrow mb-3">The experience</p>
            <h2 className="lux-heading-sm mb-14 md:mb-16">What we bring to your event</h2>
            <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
              {config.highlights.map((item, index) => (
                <div
                  key={item.title}
                  className="lux-surface p-8 md:p-10 hover:border-lux-gold/20 transition-colors duration-300"
                >
                  <span className="text-lux-gold/60 text-xs tracking-lux uppercase">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 font-display text-xl md:text-2xl text-lux-ivory">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm text-lux-muted leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Ideal occasions */}
      <section className="lux-section bg-lux-bg">
        <div className="lux-container grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <p className="lux-eyebrow mb-3">Occasions</p>
            <h2 className="lux-heading-sm">Ideal occasions</h2>
          </div>
          <ul className={`lg:col-span-7 ${INLINE_LIST}`}>
            {occasions.map((o) => (
              <li key={o} className="text-sm text-lux-secondary">
                {o}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How we customize */}
      {config.howWeCustomize?.length ? (
        <section className="lux-section lux-section-alt border-y border-white/[0.06]">
          <div className="lux-container">
            <p className="lux-eyebrow mb-3">Bespoke planning</p>
            <h2 className="lux-heading-sm mb-6">How we customize your decoration</h2>
            <p className="text-center text-lux-muted max-w-2xl mx-auto mb-12 leading-relaxed">
              Every setup is planned around your brief — not a fixed catalogue. We shape the décor
              after reviewing requirements, venue, style, event size, budget, and materials.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {config.howWeCustomize.map((item, index) => (
                <div key={item.title} className="border-t border-white/[0.08] pt-7">
                  <span className="text-lux-gold/60 text-xs tracking-lux uppercase">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 font-display text-xl text-lux-ivory">{item.title}</h3>
                  <p className="mt-3 text-sm text-lux-muted leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Popular decoration options */}
      {config.popularDecorationOptions?.length ? (
        <section className="lux-section bg-lux-bg">
          <div className="lux-container">
            <p className="lux-eyebrow mb-3">Directions</p>
            <h2 className="lux-heading-sm mb-14">Popular decoration options</h2>
            <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
              {config.popularDecorationOptions.map((item) => (
                <div key={item.title} className="border-b border-white/[0.08] pb-6">
                  <h3 className="font-display text-xl text-lux-ivory">{item.title}</h3>
                  <p className="mt-3 text-sm text-lux-muted leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Suitable venues */}
      {config.suitableVenues?.length ? (
        <section className="lux-section lux-section-alt border-y border-white/[0.06]">
          <div className="lux-container grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <p className="lux-eyebrow mb-3">Venues</p>
              <h2 className="lux-heading-sm">Suitable venues</h2>
            </div>
            <ul className={`lg:col-span-7 ${INLINE_LIST}`}>
              {config.suitableVenues.map((venue) => (
                <li key={venue} className="text-sm text-lux-secondary">
                  {venue}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* What's included */}
      {config.included?.length ? (
        <section className="lux-section bg-lux-bg">
          <div className="lux-container lux-measure">
            <p className="lux-eyebrow mb-3">Scope</p>
            <h2 className="lux-heading-sm mb-10">What&apos;s included</h2>
            <ul className="space-y-3 list-none p-0 m-0">
              {config.included.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm md:text-base text-lux-muted leading-relaxed"
                >
                  <span className="text-lux-gold/70 shrink-0" aria-hidden>
                    —
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* Optional add-ons */}
      {config.optionalAddOns?.length ? (
        <section className="lux-section lux-section-alt border-y border-white/[0.06]">
          <div className="lux-container lux-measure">
            <p className="lux-eyebrow mb-3">Extras</p>
            <h2 className="lux-heading-sm mb-10">Optional add-ons</h2>
            <ul className="space-y-3 list-none p-0 m-0">
              {config.optionalAddOns.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm md:text-base text-lux-muted leading-relaxed"
                >
                  <span className="text-lux-gold/70 shrink-0" aria-hidden>
                    —
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* Budget considerations — bespoke quotes */}
      {config.budgetConsiderations || config.pricingOverview ? (
        <section className="lux-section bg-lux-bg">
          <div className="lux-container">
            <p className="lux-eyebrow mb-3">Investment</p>
            <h2 className="lux-heading-sm mb-6">Budget considerations</h2>
            <p className="text-center text-lux-muted max-w-2xl mx-auto mb-12 leading-relaxed">
              {config.budgetConsiderations?.intro ??
                config.pricingOverview?.intro ??
                PRICING_SUMMARY}{' '}
              <Link href="/pricing" className="text-lux-gold hover:underline">
                View pricing guidance
              </Link>
              .
            </p>
            {config.budgetConsiderations?.points?.length ? (
              <div className="grid md:grid-cols-3 gap-6 md:gap-8">
                {config.budgetConsiderations.points.map((point) => (
                  <div key={point.title} className="border-t border-white/[0.08] pt-7">
                    <h3 className="font-display text-xl text-lux-ivory">{point.title}</h3>
                    <p className="mt-4 text-sm text-lux-muted leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                ))}
              </div>
            ) : config.pricingOverview?.tiers?.length ? (
              <div className="grid md:grid-cols-3 gap-6 md:gap-8">
                {config.pricingOverview.tiers.map((tier) => (
                  <div key={tier.name} className="lux-surface p-8 text-center md:text-left">
                    <h3 className="font-display text-xl text-lux-ivory">{tier.name}</h3>
                    <p className="mt-4 font-display text-2xl text-lux-gold">{tier.priceLabel}</p>
                    <p className="mt-4 text-sm text-lux-muted leading-relaxed">{tier.note}</p>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* Booking process */}
      {config.bookingProcess?.length ? (
        <section className="lux-section lux-section-alt border-t border-white/[0.06]">
          <div className="lux-container lux-measure">
            <p className="lux-eyebrow mb-3">Next steps</p>
            <h2 className="lux-heading-sm mb-10">Booking process</h2>
            <ol className="space-y-6 list-none p-0 m-0">
              {config.bookingProcess.map((item, index) => (
                <li key={item.step} className="flex gap-5">
                  <span className="font-display text-2xl text-lux-gold/40 shrink-0 w-10">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-display text-xl text-lux-ivory">{item.step}</h3>
                    <p className="mt-2 text-sm text-lux-muted leading-relaxed">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {/* Setup timeline */}
      {config.setupTimeline?.length ? (
        <section className="lux-section bg-lux-bg">
          <div className="lux-container lux-measure">
            <p className="lux-eyebrow mb-3">On the day</p>
            <h2 className="lux-heading-sm mb-10">Preparation &amp; setup timeline</h2>
            <ol className="space-y-6 list-none p-0 m-0">
              {config.setupTimeline.map((item, index) => (
                <li key={item.step} className="flex gap-5">
                  <span className="font-display text-2xl text-lux-gold/40 shrink-0 w-10">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-display text-xl text-lux-ivory">{item.step}</h3>
                    <p className="mt-2 text-sm text-lux-muted leading-relaxed">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {/* Popular themes */}
      {config.themes?.length ? (
        <section className="lux-section lux-section-alt border-t border-white/[0.06]">
          <div className="lux-container">
            <p className="lux-eyebrow mb-3">Inspiration</p>
            <h2 className="lux-heading-sm mb-14">Popular themes</h2>
            <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
              {config.themes.map((theme) => (
                <div key={theme.name} className="border-b border-white/[0.08] pb-6">
                  <h3 className="font-display text-xl text-lux-ivory">{theme.name}</h3>
                  <p className="mt-3 text-sm text-lux-muted leading-relaxed">{theme.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {workPhotos.length > 0 ? (
        <section className="lux-section lux-section-alt border-t border-white/[0.06]">
          <div className="lux-container">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-14">
              <div>
                <p className="lux-eyebrow mb-2">Portfolio</p>
                <h2 className="lux-heading-sm">Gallery</h2>
              </div>
              <Link
                href="/gallery"
                className="text-lux-gold text-sm font-medium hover:underline shrink-0"
              >
                Full gallery →
              </Link>
            </div>
            <LocationGallery
              items={workPhotos}
              source={`service_gallery:${config.slug}`}
              priorityCount={4}
            />
          </div>
        </section>
      ) : null}

      {/* Areas we serve */}
      {isLongForm ? (
        <section className="lux-section bg-lux-bg">
          <div className="lux-container">
            <p className="lux-eyebrow mb-3">Coverage</p>
            <h2 className="lux-heading-sm mb-6">Areas we serve</h2>
            <p className="text-center text-lux-muted max-w-2xl mx-auto mb-10 leading-relaxed">
              {config.areasIntro ??
                'We decorate in Bangalore neighbourhoods citywide. Explore locality pages for area-specific details.'}{' '}
              <Link href="/locations" className="text-lux-gold hover:underline">
                All areas
              </Link>
            </p>
            <ul className="flex flex-wrap justify-center gap-3 list-none p-0 m-0">
              {serviceLocalities.map((loc) => (
                <li key={loc.href}>
                  <Link
                    href={loc.href}
                    className="inline-block border-b border-lux-gold/25 pb-0.5 text-sm text-lux-secondary transition-colors duration-300 hover:border-lux-gold hover:text-lux-gold"
                  >
                    {loc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* Reviews */}
      <section className="lux-section lux-section-alt border-y border-white/[0.06]">
        <div className="lux-container max-w-3xl text-center">
          <p className="lux-eyebrow mb-3">Reviews</p>
          <h2 className="lux-heading-sm mb-8">What hosts say</h2>
          {config.testimonial ? (
            <>
              <p className="font-display text-5xl text-lux-gold/25 mb-6" aria-hidden>
                &ldquo;
              </p>
              <blockquote className="font-display text-2xl md:text-[1.75rem] leading-[1.35] text-lux-ivory">
                {config.testimonial.quote}
              </blockquote>
              <cite className="mt-8 block text-sm text-lux-muted not-italic tracking-wide">
                — {config.testimonial.attribution}
              </cite>
            </>
          ) : (
            <p className="font-display text-2xl md:text-[1.75rem] leading-[1.35] text-lux-ivory">
              Rated {GOOGLE_RATING}★ from {GOOGLE_REVIEW_COUNT} Google reviews.
            </p>
          )}
          <p className="mt-10">
            <a
              href={GOOGLE_MAPS_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-lux-gold text-sm font-medium hover:underline"
            >
              Read our {GOOGLE_REVIEW_COUNT} Google reviews →
            </a>
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="lux-section-tight bg-lux-bg">
        <div className="lux-container lux-measure">
          <p className="lux-eyebrow mb-3">Guidance</p>
          <h2 className="lux-heading-sm mb-10">Customer FAQs</h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details key={faq.q} className="lux-surface group">
                <summary className="cursor-pointer list-none px-6 py-5 font-medium text-lux-ivory flex justify-between items-center gap-4">
                  {faq.q}
                  <span className="text-lux-gold text-lg group-open:rotate-45 transition-transform duration-200">
                    +
                  </span>
                </summary>
                <p className="px-6 pb-5 text-sm text-lux-muted leading-relaxed -mt-1">{faq.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-lux-muted">
            More answers on our{' '}
            <Link href="/faq" className="text-lux-gold hover:underline">
              FAQ page
            </Link>
            .
          </p>
        </div>
      </section>

      {(() => {
        const matchingGuide = BLOG_POSTS.find((p) => p.relatedServiceHref === servicePath);
        if (!matchingGuide) return null;
        return (
          <section className="lux-section-tight bg-lux-bg border-t border-white/[0.06]">
            <div className="lux-container lux-measure text-center">
              <p className="lux-eyebrow mb-2">Planning guide</p>
              <h2 className="lux-heading-sm mb-3">{matchingGuide.title}</h2>
              <p className="text-sm text-lux-muted max-w-xl mx-auto mb-5">
                {matchingGuide.description}
              </p>
              <Link
                href={`/blog/${matchingGuide.slug}`}
                className="text-lux-gold text-sm font-medium hover:underline underline-offset-4"
              >
                Read the planning guide →
              </Link>
            </div>
          </section>
        );
      })()}

      <CoreExploreLinks
        context="service"
        related={relatedServices}
        relatedTitle="Related services"
        showLocalities={!isLongForm}
        pageKey={`service-${config.slug}`}
      />

      <ServiceReviewProof slug={config.slug} />

      {/* Contact / CTA */}
      <section className="lux-section bg-lux-bg" id="contact">
        <div className="lux-container lux-measure">
          <div className="lux-panel p-10 md:p-14 text-center">
            <p className="lux-eyebrow mb-4">Contact</p>
            <h2 className="lux-heading-sm mb-5">Tell us about your date</h2>
            <p className="text-lux-muted leading-relaxed max-w-lg mx-auto">
              {config.ctaBody ??
                `Share venue, guest count, and the atmosphere you envision. We reply with ideas and a clear quote — ${REPLY_PROMISE}.`}
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <TrackedWhatsAppLink
                href={whatsappHref}
                source={source}
                target="_blank"
                rel="noopener noreferrer"
                className="lux-btn-primary"
              >
                Chat on WhatsApp
              </TrackedWhatsAppLink>
              <TrackedPhoneLink href={phoneHref} source={source} className="lux-btn-secondary">
                Call {CONTACT.displayNumbers[0]}
              </TrackedPhoneLink>
            </div>
            <p className="mt-8 text-sm text-lux-muted">
              <Link href="/contact" className="text-lux-gold hover:underline">
                Enquiry form
              </Link>
              <span className="mx-2 opacity-40">·</span>
              <Link href="/pricing" className="text-lux-gold hover:underline">
                Pricing
              </Link>
              <span className="mx-2 opacity-40">·</span>
              <Link href="/gallery" className="text-lux-gold hover:underline">
                Gallery
              </Link>
              <span className="mx-2 opacity-40">·</span>
              <Link href="/locations" className="text-lux-gold hover:underline">
                Areas we serve
              </Link>
            </p>
          </div>
        </div>
      </section>

      <NikahValimaExtras slug={config.slug} />
      <RoomNikahSection slug={config.slug} />
      <GarlandPriceSection slug={config.slug} />
      <HowWeWorkAndCancellation />
      <HaldiPackagesSection slug={config.slug} />

      <div className="fixed bottom-0 inset-x-0 z-40 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:hidden bg-lux-bg/96 border-t border-white/[0.06]">
        <div className="grid grid-cols-2 gap-3">
          <TrackedPhoneLink
            href={`tel:${CONTACT.primary.phone}`}
            source={`${source}_sticky_call`}
            aria-label={`Call ${CONTACT.primary.display}`}
            className="lux-btn-secondary flex w-full items-center justify-center gap-2 px-3 py-3.5 text-center text-sm"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 shrink-0"
              aria-hidden="true"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            Call now
          </TrackedPhoneLink>
          <TrackedWhatsAppLink
            href={whatsappHref}
            source={`${source}_sticky_bar`}
            target="_blank"
            rel="noopener noreferrer"
            className="lux-btn-primary flex w-full items-center justify-center px-3 py-3.5 text-center text-sm"
          >
            WhatsApp quote
          </TrackedWhatsAppLink>
        </div>
      </div>
      <div className="h-24 md:hidden" aria-hidden />
    </article>
  );
}
