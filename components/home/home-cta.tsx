import Link from 'next/link';
import { CONTACT } from '@/lib/contact';
import TrackedWhatsAppLink from '@/components/analytics/TrackedWhatsAppLink';
import { PRICING_CTA_SHORT } from '@/lib/content/pricing-tiers';
import { REPLY_PROMISE } from '@/lib/local-seo/constants';

export default function HomeCta() {
  return (
    <section className="lux-section lux-section-elevated border-y border-lux-line">
      <div className="lux-container text-center max-w-3xl mx-auto lux-double-frame px-6 py-10 md:px-12 md:py-14">
        <p className="lux-eyebrow mb-3">Begin your celebration</p>
        <h2 className="lux-heading-sm mb-4">Tell us the date. We&apos;ll design the atmosphere.</h2>
        <p className="lux-body mb-8">
          Share your venue, guest count, and the feeling you want. We respond on WhatsApp with ideas
          and a clear quote — {REPLY_PROMISE}.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <TrackedWhatsAppLink
            href={CONTACT.waUrlForHome()}
            source="home_cta"
            target="_blank"
            rel="noopener noreferrer"
            className="lux-btn-primary"
          >
            Chat on WhatsApp
          </TrackedWhatsAppLink>
          <Link href="/contact" className="lux-btn-secondary">
            Send an enquiry
          </Link>
        </div>
        <p className="mt-7 text-sm text-lux-secondary">
          {PRICING_CTA_SHORT} —{' '}
          <Link
            href="/pricing"
            className="inline-flex min-h-[44px] items-center text-lux-gold hover:underline underline-offset-4 font-medium"
          >
            view full pricing
          </Link>
        </p>
      </div>
    </section>
  );
}
