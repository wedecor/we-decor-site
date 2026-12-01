import { CONTACT } from '@/lib/contact';
import { HALDI_PACKAGES } from '@/lib/content/haldi-packages';
import TrackedWhatsAppLink from '@/components/analytics/TrackedWhatsAppLink';

export default function HaldiPackagesSection({ slug }: { slug: string }) {
  if (slug !== 'haldi-decoration' || HALDI_PACKAGES.length < 3) {
    return null;
  }

  return (
    <section className="lux-section bg-lux-bg border-t border-white/[0.06]">
      <div className="lux-container">
        <h2 className="lux-heading-sm mb-8">Haldi setups &amp; prices</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HALDI_PACKAGES.map((pkg) => {
            const formatted = pkg.priceFrom.toLocaleString('en-IN');
            return (
              <div key={pkg.name} className="lux-panel p-6 flex flex-col">
                <p className="text-xs uppercase tracking-[0.16em] text-lux-muted mb-2">
                  {pkg.setting}
                </p>
                <h3 className="font-display text-xl text-lux-ivory">{pkg.name}</h3>
                <p className="mt-2 text-lg font-medium text-lux-gold">From ₹{formatted}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-lux-muted list-disc pl-5 m-0 flex-1">
                  {pkg.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="mt-6">
                  <TrackedWhatsAppLink
                    href={CONTACT.waUrl(
                      `Hi We Decor, I'm interested in the ${pkg.name} haldi setup (from ₹${formatted}) for <date>`
                    )}
                    source="service:haldi-decoration:package"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lux-btn-primary w-full text-center text-sm py-3"
                  >
                    Book this setup
                  </TrackedWhatsAppLink>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
