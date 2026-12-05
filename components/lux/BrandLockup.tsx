import Image from 'next/image';
import Link from 'next/link';
import { BRAND } from '@/lib/design/tokens';

/**
 * Primary brand lockup — charcoal ink on a transparent ground.
 *
 * The gold/cream lockups are drawn for a dark field. On ivory the cream
 * wordmark disappears, so nav and footer use the ink derivatives: charcoal
 * mark and wordmark, with the footer descriptor kept in deep gold.
 *
 * Artwork comes from the official brand kit (charcoal/cream/slate/gold system,
 * Marcellus wordmark).
 *
 * `nav`    — mark + "WE DECOR" only. The kit's horizontal lockup carries an
 *            "EVENTS · DECOR · CELEBRATIONS" descriptor whose caps are ~23px in
 *            a 270px-tall asset; at a 34px render that is under 3px and turns
 *            to mush, so the nav art is composited without it.
 * `footer` — the kit horizontal lockup intact, descriptor included, where 52px+
 *            of height makes it legible.
 *
 * Explicit width/height at every breakpoint means no layout shift.
 */
const ASSETS = {
  nav: { src: '/brand/logo-ink-navbar.png', ratio: 1026 / 204 },
  footer: { src: '/brand/logo-ink-horizontal.png', ratio: 1191 / 270 },
} as const;

const HEIGHTS = {
  nav: { mobile: 34, desktop: 46 },
  footer: { mobile: 52, desktop: 62 },
} as const;

type Props = {
  variant?: keyof typeof ASSETS;
  asLink?: boolean;
  /** Set on the one lockup that is above the fold (the navbar). */
  priority?: boolean;
};

export default function BrandLockup({
  variant = 'nav',
  asLink = true,
  // Default off — homepage LCP is the hero photo; only pass priority when
  // this lockup itself is the intentional LCP (rare).
  priority = false,
}: Props) {
  const { src, ratio } = ASSETS[variant];
  const { desktop } = HEIGHTS[variant];
  const label = `${BRAND.name} — ${BRAND.tagline}`;
  const alt = asLink ? '' : label;

  const inner = (
    <Image
      src={src}
      alt={alt}
      aria-hidden={asLink || undefined}
      width={Math.round(desktop * ratio)}
      height={desktop}
      priority={priority}
      loading={priority ? undefined : variant === 'nav' ? 'eager' : undefined}
      unoptimized
      className={variant === 'nav' ? 'h-[34px] md:h-[46px] w-auto' : 'h-[52px] md:h-[62px] w-auto'}
    />
  );

  if (!asLink) return <div className="flex items-center shrink-0">{inner}</div>;

  return (
    // min-h-[44px] on the link, not on the lockup. The mark stays 34px on
    // mobile by design (its caps turn to mush any smaller); this only grows
    // the tappable box around it to the touch minimum.
    <Link
      href="/"
      className="flex min-h-[44px] items-center shrink-0"
      aria-label={`${BRAND.name} — home`}
    >
      {inner}
    </Link>
  );
}
