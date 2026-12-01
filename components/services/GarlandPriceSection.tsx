import { CONTACT } from '@/lib/contact';
import { GARLAND_MIN_ORDER_INR, GARLAND_PRICES } from '@/lib/local-seo/north-blr';
import TrackedWhatsAppLink from '@/components/analytics/TrackedWhatsAppLink';

export default function GarlandPriceSection({ slug }: { slug: string }) {
  if (slug !== 'flower-garlands-bouquets') {
    return null;
  }

  const hasSameDay = GARLAND_PRICES.some((entry) => entry.sameDay);

  return (
    <section className="lux-section bg-lux-bg border-t border-white/[0.06]">
      <div className="lux-container max-w-4xl">
        <h2 className="lux-heading-sm mb-3">Garlands, gajre &amp; bouquet range</h2>
        <p className="mb-3 text-sm md:text-base text-lux-ivory">
          Minimum order ₹{GARLAND_MIN_ORDER_INR.toLocaleString('en-IN')} — mix any garlands, gajre
          or bouquets.
        </p>
        {hasSameDay ? (
          <p className="mb-6 text-sm text-lux-gold">Same-day delivery in north Bangalore</p>
        ) : null}

        <div className="lux-panel overflow-x-auto mt-6">
          <table className="w-full text-left border-collapse text-sm md:text-base">
            <thead>
              <tr className="border-b border-white/10 text-lux-muted">
                <th className="py-3.5 px-5 font-medium">Item</th>
                <th className="py-3.5 px-5 font-medium">Price</th>
                <th className="py-3.5 px-5 font-medium text-right">Order</th>
              </tr>
            </thead>
            <tbody>
              {GARLAND_PRICES.map((entry) => (
                <tr key={entry.item} className="border-b border-white/[0.06] last:border-b-0">
                  <td className="py-4 px-5 text-lux-ivory">{entry.item}</td>
                  <td className="py-4 px-5">
                    {entry.price !== null ? (
                      <span className="text-lux-gold font-medium">
                        ₹{entry.price.toLocaleString('en-IN')}{' '}
                        <span className="text-xs font-normal text-lux-muted">{entry.unit}</span>
                      </span>
                    ) : (
                      <span className="text-lux-muted">Price on WhatsApp</span>
                    )}
                  </td>
                  <td className="py-4 px-5 text-right">
                    <TrackedWhatsAppLink
                      href={CONTACT.waUrl(
                        `Hi We Decor, I want to order garlands/bouquets (min ₹${GARLAND_MIN_ORDER_INR.toLocaleString('en-IN')}): ${entry.item}`
                      )}
                      source="service:flower-garlands-bouquets:price_table"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center text-sm text-lux-gold hover:underline font-medium"
                    >
                      Order on WhatsApp →
                    </TrackedWhatsAppLink>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
