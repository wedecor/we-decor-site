import Image from 'next/image';
import Link from 'next/link';
import { CLOUDINARY_BASE } from '@/app/(site)/_data/work-images';

const previews = [
  {
    src: `${CLOUDINARY_BASE}haldi/haldi-bengaluru-2026-12-04-1.webp`,
    label: 'Haldi ceremony',
    caption: 'Marigold mornings',
    alt: 'Outdoor lawn Haldi marigold canopy with yellow drapes and golden lotus urlis by We Decor in Bengaluru',
  },
  {
    src: `${CLOUDINARY_BASE}wedding/wedding-jp-nagar-2026-12-03-1.webp`,
    label: 'Wedding mandap',
    caption: 'Floral wedding mandap',
    alt: 'Fresh flower wedding mandap with white drapes, red and pink roses, and Ganesha motif by We Decor in Bengaluru',
  },
  {
    src: `${CLOUDINARY_BASE}reception/reception-jp-nagar-2026-12-03-1.webp`,
    label: 'Reception',
    caption: 'Stage & reception',
    alt: 'Wedding reception stage with pastel pink and white rose arch, crystal chandelier, and gold couple sofa in Bengaluru',
  },
  {
    src: `${CLOUDINARY_BASE}bridal-entry/bridal-entry-rt-nagar-2026-12-03-1.webp`,
    label: 'Bridal entry',
    caption: 'Phoolon ki chadar & doli',
    alt: 'Fresh flower phoolon ki chadar and doli canopy with peach roses and jasmine strings by We Decor in Bengaluru',
  },
  {
    src: `${CLOUDINARY_BASE}car/car-jp-nagar-2026-12-03-1.webp`,
    label: 'Wedding car',
    caption: 'Fresh flower wedding car',
    alt: 'White wedding car bonnet floral decoration with peach roses, white chrysanthemums, and gold net ribbon in Bengaluru',
  },
] as const;

export default function HomeGalleryPreview() {
  return (
    <section className="lux-section bg-lux-elevated border-y border-lux-line">
      <div className="lux-container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <p className="lux-eyebrow mb-3">Portfolio</p>
            <h2 className="lux-heading-sm">Recent setups in Bengaluru</h2>
          </div>
          <Link href="/gallery" className="lux-btn-secondary text-sm shrink-0">
            Full gallery
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {previews.map((img, i) => (
            <figure
              key={img.src}
              className={`group relative overflow-hidden rounded-[4px] border border-lux-gold/10 ${
                i === 0
                  ? 'col-span-2 row-span-2 aspect-square md:aspect-auto md:h-full'
                  : 'aspect-[4/5]'
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover lux-image-cinematic transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
                sizes={i === 0 ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 50vw, 25vw'}
                loading="lazy"
              />
              <figcaption className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-[#23262B]/92 via-[#23262B]/55 to-transparent">
                <span className="text-xs text-[#FBF7EF]">{img.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
