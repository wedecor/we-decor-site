import Link from 'next/link';
import { NIKAH_PACKAGES, WALIMA_PACKAGES } from '@/lib/local-seo/north-blr';

const RELATED_CEREMONY_LINKS = [
  { label: 'Nikah Decoration', href: '/services/nikah-decoration' },
  { label: 'Walima / Valima Decor', href: '/services/valima-decoration' },
  { label: 'Nikah & Bridal Room', href: '/services/room-decoration' },
  { label: 'Bridal & Doli Entry', href: '/services/bridal-entry-decoration' },
  { label: 'Garlands, Gajre & Bouquets', href: '/services/flower-garlands-bouquets' },
  {
    label: 'Nikah & Walima Cost Guide',
    href: '/blog/nikah-walima-shukrana-decoration-cost-bangalore',
  },
] as const;

export default function NikahValimaExtras({ slug }: { slug: string }) {
  if (slug !== 'nikah-decoration' && slug !== 'valima-decoration') {
    return null;
  }

  const packages = slug === 'nikah-decoration' ? NIKAH_PACKAGES : WALIMA_PACKAGES;
  const ceremonyLabel = slug === 'nikah-decoration' ? 'Nikah' : 'Walima / Valima';

  return (
    <>
      {packages.length >= 2 ? (
        <section className="lux-section bg-lux-bg border-t border-white/[0.06]">
          <div className="lux-container">
            <h2 className="lux-heading-sm mb-8">{ceremonyLabel} decoration packages</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {packages.map((pkg) => (
                <div key={pkg.name} className="lux-panel p-6">
                  <h3 className="font-display text-xl text-lux-ivory">{pkg.name}</h3>
                  <p className="mt-2 text-lg font-medium text-lux-gold">
                    ₹{pkg.price.toLocaleString('en-IN')}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-sm text-lux-muted list-disc pl-5 m-0">
                    {pkg.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="lux-section bg-lux-bg border-t border-white/[0.06]">
        <div className="lux-container max-w-4xl">
          <h2 className="lux-heading-sm mb-5">At home or at a banquet</h2>
          <p className="text-base md:text-lg text-lux-muted leading-relaxed">
            Whether you are hosting an intimate nikah in your living room or a walima reception at a
            banquet hall that allows outside decorators, we tailor the layout to your floor plan.
            Options include floral or draped parda partitions for separate seating, a fresh-flower
            phoolon ki chadar walkway, coordinated doli and bridal entry styling, a nikah room
            add-on with canopy drapes and candles, and fresh gajre and haar for the bride&apos;s
            side. Every frame is freestanding with zero wall drilling, and our crew handles morning
            setup and post-event teardown.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {RELATED_CEREMONY_LINKS.filter((item) => item.href !== `/services/${slug}`).map(
              (item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-lux-gold hover:border-lux-gold/50 transition-colors"
                >
                  {item.label}
                </Link>
              )
            )}
          </div>
        </div>
      </section>
    </>
  );
}
