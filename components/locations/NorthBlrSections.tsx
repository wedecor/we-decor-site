import Image from 'next/image';
import Link from 'next/link';
import {
  AREA_LOCAL,
  AREA_PHOTOS,
  AREA_REVIEWS,
  type NorthBlrSlug,
} from '@/lib/local-seo/north-blr';
import {
  BALLOON_START_INR,
  CAR_START_INR,
  FLORAL_START_INR,
  GARLAND_START_INR,
} from '@/lib/content/pricing-tiers';

const POPULAR_LINKS = [
  { label: 'Nikah Decoration', href: '/services/nikah-decoration' },
  { label: 'Walima / Valima Decor', href: '/services/valima-decoration' },
  { label: 'Nikah & Bridal Room', href: '/services/room-decoration' },
  { label: 'Garlands & Gajre', href: '/services/flower-garlands-bouquets' },
  { label: 'Bridal & Doli Entry', href: '/services/bridal-entry-decoration' },
  { label: 'Mehndi Ceremony Decor', href: '/services/mehndi-decoration' },
  { label: 'Haldi Decoration', href: '/services/haldi-decoration' },
  { label: 'Birthday Decoration', href: '/services/birthday-decoration' },
] as const;

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export default function NorthBlrSections({
  slug,
  areaName,
}: {
  slug: NorthBlrSlug;
  areaName: string;
}) {
  const localData = AREA_LOCAL[slug];
  const notes = localData?.notes ?? [];
  const localFaqs = localData?.faqs ?? [];
  const photos = AREA_PHOTOS.filter((p) => p.area === slug);
  const reviews = AREA_REVIEWS.filter((r) => r.area === slug);

  return (
    <>
      {/* b. Popular here */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 md:pt-14">
        <div className="lux-surface p-6 md:p-8">
          <h2 className="lux-heading-sm mb-4">Popular here in {areaName}</h2>
          <div className="flex flex-wrap gap-3">
            {POPULAR_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[44px] items-center rounded-[4px] border border-lux-line bg-white px-4 py-2 text-sm text-lux-ivory hover:border-lux-gold hover:text-lux-gold transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* c. Local notes (>= 2) */}
      {notes.length >= 2 ? (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-10">
          <div className="lux-surface p-6 md:p-8">
            <h2 className="lux-heading-sm mb-4">Local notes for {areaName}</h2>
            <ul className="space-y-2 text-sm md:text-base text-lux-muted list-disc pl-5 m-0">
              {notes.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* d. Area gallery (>= 3) */}
      {photos.length >= 3 ? (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-10">
          <div className="lux-surface p-6 md:p-8">
            <h2 className="lux-heading-sm mb-6">Decorations in {areaName}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {photos.map((photo) => (
                <figure key={photo.src} className="m-0">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] border border-lux-line bg-lux-elevated">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      loading="lazy"
                      unoptimized
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-sm text-lux-muted">{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* e. Starting prices strip (from pricing constants) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-10">
        <div className="lux-surface p-6 md:p-8">
          <h2 className="lux-heading-sm mb-4">Transparent starting prices</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="rounded-[4px] border border-lux-line bg-lux-elevated/80 p-4">
              <p className="text-lux-muted">Garland orders</p>
              <p className="mt-1 text-lg font-medium text-lux-gold">
                From {formatInr(GARLAND_START_INR)}
              </p>
            </div>
            <div className="rounded-[4px] border border-lux-line bg-lux-elevated/80 p-4">
              <p className="text-lux-muted">Car decoration</p>
              <p className="mt-1 text-lg font-medium text-lux-gold">
                From {formatInr(CAR_START_INR)}
              </p>
            </div>
            <div className="rounded-[4px] border border-lux-line bg-lux-elevated/80 p-4">
              <p className="text-lux-muted">Birthday &amp; balloon</p>
              <p className="mt-1 text-lg font-medium text-lux-gold">
                From {formatInr(BALLOON_START_INR)}
              </p>
            </div>
            <div className="rounded-[4px] border border-lux-line bg-lux-elevated/80 p-4">
              <p className="text-lux-muted">Nikah, haldi &amp; stage</p>
              <p className="mt-1 text-lg font-medium text-lux-gold">
                From {formatInr(FLORAL_START_INR)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* f. Reviews (>= 1) */}
      {reviews.length >= 1 ? (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-10">
          <div className="lux-surface p-6 md:p-8">
            <h2 className="lux-heading-sm mb-6">Client reviews from {areaName}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reviews.map((review, idx) => (
                <blockquote
                  key={idx}
                  className="m-0 rounded-[4px] border border-lux-line bg-lux-elevated/80 p-5"
                >
                  <p className="text-sm md:text-base text-lux-ivory leading-relaxed">
                    “{review.text}”
                  </p>
                  <footer className="mt-3 flex items-center justify-between text-xs text-lux-muted">
                    <span>
                      {review.author} · {review.eventType}
                    </span>
                    {review.googleUrl ? (
                      <a
                        href={review.googleUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lux-gold hover:underline"
                      >
                        Read on Google
                      </a>
                    ) : null}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* g. Local FAQs (>= 2) */}
      {localFaqs.length >= 2 ? (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-10">
          <div className="lux-surface p-6 md:p-8">
            <h2 className="lux-heading-sm mb-6">{areaName} decoration FAQs</h2>
            <dl className="space-y-4 m-0">
              {localFaqs.map((faq, idx) => (
                <div key={idx} className="border-b border-lux-line pb-4 last:border-b-0 last:pb-0">
                  <dt className="font-medium text-lux-ivory">{faq.q}</dt>
                  <dd className="mt-1.5 ml-0 text-sm text-lux-muted">{faq.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ) : null}
    </>
  );
}
