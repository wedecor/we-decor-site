import { CONTACT } from '@/lib/contact';
import { GARLAND_PRICES } from '@/lib/local-seo/north-blr';
import TrackedWhatsAppLink from '@/components/analytics/TrackedWhatsAppLink';

export default function GarlandPriceSection({ slug }: { slug: string }) {
  if (slug !== 'flower-garlands-bouquets') {
    return null;
  }

  const pricedItems = GARLAND_PRICES.filter(
    (entry): entry is typeof entry & { price: number } => entry.price !== null
  );

  if (pricedItems.length === 0) {
    return null;
  }

  const hasSameDay = GARLAND_PRICES.some((entry) => entry.sameDay);

  return (
    <section className="lux-section bg-lux-bg border-t border-white/[0.06]">
      <div className="lux-container max-w-4xl">
        <h2 className="lux-heading-sm mb-3">Published garland &amp; bouquet prices</h2>
        {hasSameDay ? (
          <p className="mb-6 text-sm text-lux-gold">Same-day delivery in north Bangalore</p>
        ) : null}

        <div className="lux-panel overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm md:text-base">
            <thead>
              <tr className="border-b border-white/10 text-lux-muted">
                <th className="py-3.5 px-5 font-medium">Item</th>
                <th className="py-3.5 px-5 font-medium">Starting price</th>
                <th className="py-3.5 px-5 font-medium text-right">Order</th>
              </tr>
            </thead>
            <tbody>
              {pricedItems.map((entry) => (
                <tr key={entry.item} className="border-b border-white/[0.06] last:border-b-0">
                  <td className="py-4 px-5 text-lux-ivory">{entry.item}</td>
                  <td className="py-4 px-5 text-lux-gold font-medium">
                    ₹{entry.price.toLocaleString('en-IN')}{' '}
                    <span className="text-xs font-normal text-lux-muted">{entry.unit}</span>
                  </td>
                  <td className="py-4 px-5 text-right">
                    <TrackedWhatsAppLink
                      href={CONTACT.waUrl(`Hi We Decor, I want to order ${entry.item}`)}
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
