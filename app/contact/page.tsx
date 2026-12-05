import type { Metadata } from 'next';
import nextDynamic from 'next/dynamic';
import { pageMetadata } from '@/lib/metadata';
import { CONTACT } from '@/lib/contact';
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT, REPLY_PROMISE } from '@/lib/local-seo/constants';
import { EVENTS_DECORATED } from '@/lib/content/business-facts';
import { formatPostalAddressText } from '@/lib/schema/_helpers';
import TrackedWhatsAppLink from '@/components/analytics/TrackedWhatsAppLink';
import TrackedPhoneLink from '@/components/analytics/TrackedPhoneLink';
import SchemaScript from '@/components/seo/SchemaScript';
import { buildContactPageGraph, withBreadcrumb } from '@/lib/schema';
import SiteBreadcrumbs, { siteBreadcrumbsToSchemaItems } from '@/components/seo/SiteBreadcrumbs';
import { getEventTypeOptions } from '@/lib/services/leads/eventTypeOptions';
import { AREAS_FOR_FORM } from '@/lib/services/leads/formAreas';

const ContactFormClient = nextDynamic(() => import('@/components/contact/ContactFormClient'), {
  loading: () => (
    <div className="space-y-8 py-4" aria-busy="true" aria-label="Loading enquiry form">
      {[1, 2, 3, 4].map((n) => (
        <div key={n} className="h-10 border-b border-lux-line animate-pulse" />
      ))}
    </div>
  ),
});

export const metadata: Metadata = pageMetadata({
  path: '/contact',
  title: 'Contact Event Decorators Bangalore — Free Quote',
  description: `Call or WhatsApp ${CONTACT.primary.display} for event decoration in Bangalore. Birthday & balloon setups from ₹3,000, haldi & wedding decor from ₹5,000. Free site visit.`,
});

export const dynamic = 'force-static';
// Event types come from the app; refresh the static page hourly.
export const revalidate = 3600;

const CRUMBS = [
  { name: 'Home', href: '/' },
  { name: 'Contact', href: '/contact' },
];

export default async function ContactPage() {
  const eventTypes = await getEventTypeOptions();

  return (
    <div className="lux-page">
      <SchemaScript
        data={withBreadcrumb(
          buildContactPageGraph({
            name: 'Contact We Decor Events',
            description: `Call or WhatsApp ${CONTACT.primary.display} for event decoration in Bangalore. Birthday & balloon setups from ₹3,000, haldi & wedding decor from ₹5,000. Free site visit.`,
          }),
          siteBreadcrumbsToSchemaItems(CRUMBS)
        )}
      />
      <div className="lux-container pb-2">
        <SiteBreadcrumbs items={CRUMBS} />
      </div>

      <section className="lux-section-tight pt-0 pb-14 md:pb-16 border-b border-lux-line">
        <div className="lux-container">
          <div className="lux-reveal max-w-2xl">
            <p className="lux-eyebrow mb-6">Private enquiries</p>
            <h1 className="font-display text-[2.25rem] md:text-[2.85rem] font-light text-lux-ivory tracking-tight leading-[1.14]">
              Begin your consultation
            </h1>
            <p className="lux-body mt-7">
              Tell us the date, venue, and atmosphere you envision. We respond with a thoughtful
              proposal — {REPLY_PROMISE}.
            </p>
            <address className="lux-body-sm mt-6 not-italic text-lux-secondary">
              {formatPostalAddressText()}
            </address>
            <p className="mt-3 text-xs md:text-sm text-lux-muted">
              <span className="text-lux-gold font-medium">
                {GOOGLE_RATING.toFixed(1)}★ ({GOOGLE_REVIEW_COUNT} Google reviews)
              </span>{' '}
              · Free site visit across Bengaluru · {REPLY_PROMISE}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <TrackedWhatsAppLink
                href={CONTACT.waUrl(
                  'Hi We Decor! I would like a decoration quote for ___ (event) on ___ (date) in ___ (area).'
                )}
                source="contact_page_hero"
                className="lux-btn-whatsapp"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp {CONTACT.primary.display}
              </TrackedWhatsAppLink>
              <TrackedPhoneLink
                href={`tel:${CONTACT.primary.phone}`}
                source="contact_page_hero"
                className="lux-btn-secondary"
              >
                Call {CONTACT.primary.display}
              </TrackedPhoneLink>
            </div>
            <div className="lux-divider mt-10 max-w-[8rem]" />
          </div>
        </div>
      </section>

      <section className="lux-section-tight pt-14 md:pt-16 pb-28 md:pb-36">
        <div className="lux-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 lux-reveal lux-reveal-delay-1 lux-double-frame px-5 py-6 md:px-8 md:py-8">
              <p className="lux-eyebrow mb-2">Inquiry form</p>
              <p className="text-sm text-lux-secondary mb-6">
                Takes 30 seconds · Free quote &amp; site visit
              </p>
              <ContactFormClient eventTypes={eventTypes} areas={AREAS_FOR_FORM} />
            </div>

            <aside className="lg:col-span-5 lux-panel p-7 md:p-8 space-y-6">
              <div>
                <p className="lux-eyebrow mb-2">What happens next</p>
                <h2 className="font-display text-2xl text-lux-ivory leading-snug">
                  Calm planning, start to wrap-up
                </h2>
              </div>

              <ol className="space-y-5 list-none p-0 m-0">
                <li className="border-b border-lux-divider pb-4">
                  <p className="text-xs tracking-lux uppercase text-lux-gold font-medium mb-1">
                    01 · {REPLY_PROMISE}
                  </p>
                  <p className="text-sm text-lux-secondary leading-relaxed">
                    We share setup photos matched to your venue and clear pricing on WhatsApp or
                    call.
                  </p>
                </li>
                <li className="border-b border-lux-divider pb-4">
                  <p className="text-xs tracking-lux uppercase text-lux-gold font-medium mb-1">
                    02 · Free site visit across Bengaluru
                  </p>
                  <p className="text-sm text-lux-secondary leading-relaxed">
                    Our team measures your home, terrace, apartment clubhouse, or banquet hall
                    before you decide.
                  </p>
                </li>
                <li>
                  <p className="text-xs tracking-lux uppercase text-lux-gold font-medium mb-1">
                    03 · On-time setup &amp; teardown included
                  </p>
                  <p className="text-sm text-lux-secondary leading-relaxed">
                    Fresh florals, tested lighting, and full post-event dismantling handled by our
                    in-house crew.
                  </p>
                </li>
              </ol>

              <div className="pt-5 border-t border-lux-line space-y-3">
                <p className="text-xs text-lux-muted">
                  {EVENTS_DECORATED} events decorated · {GOOGLE_RATING.toFixed(1)}★ across{' '}
                  {GOOGLE_REVIEW_COUNT} Google reviews
                </p>
                <div className="flex flex-wrap gap-3">
                  <TrackedWhatsAppLink
                    href={CONTACT.waUrl(
                      'Hi We Decor! I would like a decoration quote for ___ (event) on ___ (date) in ___ (area).'
                    )}
                    source="contact_page"
                    className="lux-btn-whatsapp text-sm px-5 py-3"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </TrackedWhatsAppLink>
                  <TrackedPhoneLink
                    href={`tel:${CONTACT.primary.phone}`}
                    source="contact_page_aside"
                    className="lux-btn-secondary text-sm px-5 py-3"
                  >
                    Call {CONTACT.primary.display}
                  </TrackedPhoneLink>
                </div>
                <p className="text-xs text-lux-muted leading-relaxed pt-1">
                  {formatPostalAddressText()}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
