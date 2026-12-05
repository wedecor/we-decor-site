import Link from 'next/link';
import { CONTACT } from '@/lib/contact';
import TrackedWhatsAppLink from '@/components/analytics/TrackedWhatsAppLink';
import { SERVED_AREA_COUNT } from '@/lib/local-seo/locality-count';
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT, REPLY_PROMISE } from '@/lib/local-seo/constants';

/**
 * Above-the-fold trust strip — reinforces the homepage SERP promise (price floor,
 * verified rating, event count, and locality reach).
 */
const trustItems = [
  { value: 'From ₹1,500', label: 'transparent packages', href: '/pricing' },
  {
    value: `${GOOGLE_RATING}★`,
    label: `from ${GOOGLE_REVIEW_COUNT} Google reviews`,
    href: '/reviews',
  },
  { value: '500+', label: 'events decorated', href: '/gallery' },
  { value: String(SERVED_AREA_COUNT), label: 'Bangalore areas served', href: '/locations' },
] as const;

export default function HomeTrustStrip() {
  return (
    <section aria-label="Why families trust We Decor" className="border-b border-lux-line">
      <div className="lux-container py-8 md:py-10">
        <ul className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-x-5 xl:gap-x-2.5 gap-y-2 list-none p-0 m-0 text-center">
          {trustItems.map((item, i) => (
            <li key={item.label} className="flex items-center gap-2.5">
              {i > 0 ? (
                <span className="hidden xl:inline text-lux-gold" aria-hidden>
                  ·
                </span>
              ) : null}
              <Link
                href={item.href}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[13px] text-lux-secondary whitespace-nowrap transition-colors duration-500 hover:text-lux-ivory"
              >
                <span className="text-lux-gold-soft font-medium">{item.value}</span>
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
          <li className="flex items-center gap-2.5">
            <span className="hidden xl:inline text-lux-gold" aria-hidden>
              ·
            </span>
            <TrackedWhatsAppLink
              href={CONTACT.waUrlForHome()}
              source="home_trust_strip"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-[13px] text-lux-secondary whitespace-nowrap transition-colors duration-500 hover:text-lux-ivory"
            >
              <span className="text-lux-gold-soft font-medium">WhatsApp</span>
              <span>· {REPLY_PROMISE}</span>
            </TrackedWhatsAppLink>
          </li>
        </ul>
      </div>
    </section>
  );
}
