import Link from 'next/link';

export default function RoomNikahSection({ slug }: { slug: string }) {
  if (slug !== 'room-decoration') {
    return null;
  }

  return (
    <section className="lux-section bg-lux-bg border-t border-white/[0.06]">
      <div className="lux-container max-w-4xl">
        <h2 className="lux-heading-sm mb-5">Nikah room styling</h2>
        <p className="text-base md:text-lg text-lux-muted leading-relaxed">
          Preparing a bridal or couple suite for a nikah or walima night calls for quiet, tactile
          details that photograph warmly without cluttering the room. We dress the bed and corners
          with sheer canopy nets, fresh rose petals, flameless or glass-enclosed candles, a custom
          couple name board, and subtle floral fragrance from fresh jasmine and tuberose. Every
          fixture is tied softly to headboards or freestanding poles so furniture and paint stay
          untouched.
        </p>
        <p className="mt-5 text-sm">
          <Link
            href="/services/nikah-decoration"
            className="text-lux-gold underline underline-offset-4 hover:text-lux-ivory transition-colors"
          >
            Pairing with a home or hall ceremony? Explore Nikah decoration →
          </Link>
        </p>
      </div>
    </section>
  );
}
