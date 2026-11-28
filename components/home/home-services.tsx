import Image from 'next/image';
import Link from 'next/link';
import FadeIn from '@/components/lux/FadeIn';
import { SERVICE_IMAGES } from '@/lib/images';

const services = [
  {
    title: 'Haldi Decoration',
    tag: 'From ₹5,000 · Marigold & urli',
    image: SERVICE_IMAGES.haldi,
    href: '/services/haldi-decoration',
    alt: 'Marigold and gold haldi ceremony backdrop in Bengaluru',
  },
  {
    title: 'Engagement Stage',
    tag: 'From ₹5,000 · Ring ceremony & Roka',
    image: SERVICE_IMAGES.engagement,
    href: '/services/engagement-decoration',
    alt: 'Romantic engagement stage with florals and soft lighting in Bangalore',
  },
  {
    title: 'Wedding Decorators',
    tag: 'From ₹5,000 · Mandap & reception',
    image: '/home-preview/reception.webp',
    href: '/services/wedding-setup',
    alt: 'Wedding reception stage décor with floral backdrop in Bengaluru',
  },
  {
    title: 'Birthday Decoration',
    tag: 'From ₹3,000 · Home & venues',
    image: SERVICE_IMAGES.birthday,
    href: '/services/birthday-decoration',
    alt: 'Birthday balloon and cake-table decoration in a Bangalore home',
  },
  {
    title: 'Baby Shower & Seemantham',
    tag: 'From ₹5,000 · Cradle & blessing nook',
    image: '/work/baby-shower/baby-shower-seemantham-marigold-decoration-bangalore.webp',
    href: '/services/baby-shower-decoration',
    alt: 'Baby shower and Seemantham floral backdrop decoration in Bangalore',
  },
  {
    title: 'Wedding Car Decoration',
    tag: 'From ₹2,500 · Doorstep rose & orchid',
    image: '/work/car/wedding-car-floral-decoration-bangalore.webp',
    href: '/services/car-decoration',
    alt: 'Wedding car fresh flower decoration in Bangalore from ₹2,500',
  },
] as const;

const additionalServiceLinks = [
  { label: 'Corporate Event Decor', href: '/services/corporate-decoration' },
  { label: 'Bridal & Surprise Room Decor', href: '/services/room-decoration' },
  { label: 'Balloon Decoration (From ₹3,000)', href: '/services/balloon-decoration' },
  { label: 'Fresh Flower Decoration', href: '/services/floral-decoration' },
  { label: 'Wedding Reception Stage', href: '/services/reception-decoration' },
  { label: 'Nikah Ceremony Decor', href: '/services/nikah-decoration' },
  { label: 'Valima & Shukrana Stages', href: '/services/valima-decoration' },
  { label: 'Roka Ceremony Decor', href: '/services/roka-decoration' },
  { label: 'Baat Pakki & Mangni Decor', href: '/services/baat-pakki-decoration' },
  { label: 'Naming Ceremony & Cradle', href: '/services/naming-ceremony-decoration' },
  { label: 'Mehndi Ceremony Decor', href: '/services/mehndi-decoration' },
  { label: 'Bridal Shower & Bride-to-Be', href: '/services/bridal-shower-decoration' },
  { label: 'Housewarming & Griha Pravesh', href: '/services/housewarming-decoration' },
  { label: 'Anniversary Setups', href: '/services/anniversary-decoration' },
  { label: 'Romantic Proposals', href: '/services/proposal-decoration' },
  { label: 'Home Celebrations', href: '/services/home-decoration' },
  { label: 'Terrace & Rooftop Decor', href: '/services/terrace-decoration' },
  { label: 'Cabana Tent & Balloon Setup', href: '/services/tent-balloon-setup' },
  { label: 'Shukrana Home Setups', href: '/services/shukrana-decoration' },
  { label: 'Half Saree Function Decor', href: '/services/half-saree-decoration' },
  { label: 'Bridal Entry & Doli Decor', href: '/services/bridal-entry-decoration' },
  { label: 'Flower Garlands & Bouquets', href: '/services/flower-garlands-bouquets' },
  { label: 'Stage & Backdrop Styling', href: '/services/decoration' },
] as const;

export default function HomeServices() {
  return (
    <section className="lux-section pt-14 md:pt-20 bg-lux-bg">
      <div className="lux-container">
        <FadeIn>
          <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
            <p className="lux-eyebrow mb-3">Our craft</p>
            <h2 className="lux-heading">Signature celebrations</h2>
            <p className="lux-body mt-5">
              Image-led experiences across Bengaluru — each setup designed for atmosphere,
              photography, and effortless hosting.
            </p>
          </div>
        </FadeIn>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-8 list-none p-0 m-0">
          {services.map((service, index) => (
            <li key={service.title}>
              <FadeIn delay={index * 0.05}>
                <Link href={service.href} className="lux-card-image block h-full group">
                  <div className="relative aspect-[4/5] w-full">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      className="object-cover lux-image-cinematic transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                      quality={70}
                      loading="lazy"
                      /*
                        The car file is already a 107KB WebP. Sending it through
                        /_next/image 402s while the free transformation quota
                        is exhausted, and this photo was never cached, so the
                        card renders its alt text on an empty panel. The other
                        five cards still hit previously cached optimizer URLs.
                      */
                      unoptimized={service.image.startsWith('/work/')}
                    />
                    <div className="absolute inset-0 lux-overlay-cinematic opacity-95 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-0 inset-x-0 p-6">
                      {/*
                        gold/90 over a photograph measures 3.59:1 where the
                        image blows out behind it — the overlay only darkens by
                        0.72, it does not flatten the photo. gold-soft keeps the
                        gold voice and holds 5.78:1 against the brightest frame
                        in the set. Never put lux-gold on a photo at this size.
                      */}
                      <p className="text-xs tracking-lux uppercase text-lux-gold-soft mb-1">
                        {service.tag}
                      </p>
                      <h3 className="font-display text-2xl text-lux-ivory">{service.title}</h3>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            </li>
          ))}
        </ul>
        <div className="mt-12 pt-10 border-t border-white/[0.08] text-center">
          <p className="text-xs uppercase tracking-lux text-lux-muted mb-5">
            More decoration services across Bengaluru
          </p>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 list-none p-0 m-0 max-w-4xl mx-auto">
            {additionalServiceLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-lux-secondary hover:text-lux-gold-soft transition-colors duration-300"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/services" className="lux-btn-secondary text-sm">
              All services
            </Link>
            <Link href="/pricing" className="lux-btn-primary text-sm">
              See all package prices
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
