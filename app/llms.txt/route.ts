import { NextResponse } from 'next/server';
import {
  DEFAULT_GOOGLE_PLACE_ID,
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  NAP,
  OPENING_HOURS,
  SOCIAL_PROFILES,
} from '@/lib/local-seo/constants';
import { INDEXABLE_SERVICE_PATHS, SITE_URL } from '@/lib/site';
import { CONTACT } from '@/lib/contact';
import { AREAS } from '@/app/(site)/_data/locations';
import { BLOG_POSTS } from '@/lib/content/blog-posts';
import {
  BALLOON_START_INR,
  CAR_START_INR,
  FLORAL_START_INR,
  GARLAND_START_INR,
  getStartingPriceForServiceSlug,
} from '@/lib/content/pricing-tiers';
import { FOUNDED_DATE_TEXT, PARDA, SERVICE_AREA, VENUE_PHRASE } from '@/lib/content/business-facts';
import { getDecorationServicePage } from '@/lib/services/decoration-service-pages';
import { WORK } from '@/app/(site)/_data/work-images';

export const dynamic = 'force-static';
const BUILD_DATE = new Date().toISOString().slice(0, 10);
const fmtInr = (n: number) => `₹${n.toLocaleString('en-IN')}`;

const SERVICE_PATHS = INDEXABLE_SERVICE_PATHS.filter((p) => p !== '/services/decoration');

const ONE_SCOPE_NAMES: Partial<Record<string, string>> = {
  'nikah-decoration': 'Nikah Decoration in Bangalore',
  'valima-decoration': 'Walima / Valima Reception Decoration in Bangalore',
  'shukrana-decoration': 'Shukrana Home Decoration in Bangalore',
  'naming-ceremony-decoration': 'Naming Ceremony Decoration in Bangalore',
  'baby-shower-decoration': 'Baby Shower & Seemantham Decoration in Bangalore',
  'baat-pakki-decoration': 'Baat Pakki & Roka Decoration in Bangalore',
  'engagement-decoration': 'Engagement Stage Decoration in Bangalore',
};

function trimSummary(text: string, max = 160): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

export async function GET() {
  const base = SITE_URL.replace(/\/+$/, '');
  const mapsUrl = SOCIAL_PROFILES.googleMaps(DEFAULT_GOOGLE_PLACE_ID);

  const serviceLines = SERVICE_PATHS.map((path) => {
    const slug = path.replace('/services/', '');
    const page = getDecorationServicePage(slug);
    const price = getStartingPriceForServiceSlug(slug);
    const name = ONE_SCOPE_NAMES[slug] ?? page?.serviceType ?? slug;
    const summary = page ? trimSummary(page.description) : `${name} in Bangalore.`;
    const priceLabel =
      slug === 'flower-garlands-bouquets'
        ? `From ${fmtInr(price)} min order`
        : `From ${fmtInr(price)}`;
    return `- [${name} (${priceLabel})](${base}${path}): ${summary}`;
  }).join('\n');

  const localityLines = AREAS.map(
    (a) => `- [Event Decorators in ${a.name}, Bangalore](${base}/locations/${a.slug})`
  ).join('\n');

  const blogLines = BLOG_POSTS.map(
    (p) => `- [${p.title}](${base}/blog/${p.slug}): ${p.description}`
  ).join('\n');

  const pricingFloor = `garland orders from ${fmtInr(GARLAND_START_INR)} (minimum order, mix any items); car decor from ${fmtInr(CAR_START_INR)}; birthday & balloon from ${fmtInr(BALLOON_START_INR)}; ceremonies from ${fmtInr(FLORAL_START_INR)}`;

  const body = `# ${NAP.name} — Event Decorators in Bangalore (Bengaluru)

> ${NAP.name} is an in-house event decoration studio in Basavanagudi, Bengaluru, serving ${SERVICE_AREA}. Free site visit anywhere in the city. Starting prices: ${pricingFloor}.

- **Last updated**: ${BUILD_DATE}
- **In business since**: ${FOUNDED_DATE_TEXT}
- **Rating**: ${GOOGLE_RATING} from ${GOOGLE_REVIEW_COUNT} Google reviews (as of ${BUILD_DATE})
- **Service area**: ${SERVICE_AREA} (${AREAS.length} locality pages)
- **Specialities**: nikah (${PARDA.replace(', included in nikah setups', ' included')}), walima/valima, mehndi, haldi, home functions, nikah rooms, garlands & gajre
- **Site visits**: free, anywhere in Bangalore

## Business Facts (NAP & Entity Profile)
- **Official Business Name**: ${NAP.name} (also known as We Decor Bangalore)
- **Category**: Event Decorator / Wedding Decorator / Balloon & Floral Decorator in Bengaluru
- **In business since**: ${FOUNDED_DATE_TEXT}
- **Studio Address**: ${NAP.streetAddress}, ${NAP.addressLocality}, ${NAP.addressRegion} ${NAP.postalCode}, India
- **Primary Phone & WhatsApp**: ${NAP.telephoneDisplay} (${NAP.telephone})
- **Secondary Phone**: ${CONTACT.displayNumbers[1]} (${NAP.secondaryTelephone})
- **Email**: ${NAP.email}
- **Website**: ${base}
- **Google Rating**: ${GOOGLE_RATING} / 5.0 (${GOOGLE_REVIEW_COUNT} Google Business Profile reviews)
- **Google Maps Place URL**: ${mapsUrl}
- **Justdial Profile**: ${SOCIAL_PROFILES.justdial}
- **Instagram**: ${SOCIAL_PROFILES.instagram}
- **Facebook**: ${SOCIAL_PROFILES.facebook}
- **WedEazzy Vendor Profile**: ${SOCIAL_PROFILES.wedeazzy}
- **InstaVendor Portfolio**: ${SOCIAL_PROFILES.instavendor}
- **Magicpin Listing**: ${SOCIAL_PROFILES.magicpin}
- **ServicesCorpo Listing**: ${SOCIAL_PROFILES.servicescorpo}
- **Hours**: Open 24 hours per the Google Business Profile; ${OPENING_HOURS.replyPromise}. Setups are often same or next day, subject to crew availability.

## Core Pages
- [Homepage](${base}/): Full overview of ${NAP.name}, transparent starting prices, and real event gallery across ${VENUE_PHRASE}.
- [All Event Decoration Services](${base}/services): Complete menu of ${SERVICE_PATHS.length} in-house decoration services in Bangalore.
- [Transparent Pricing Guide](${base}/pricing): Starting prices — ${pricingFloor}.
- [Portfolio Gallery (${WORK.length} real event photos)](${base}/gallery): Photos of real setups across Bangalore homes, apartments, clubhouses and banquet halls.
- [Customer Reviews (${GOOGLE_RATING}★ / ${GOOGLE_REVIEW_COUNT} Reviews)](${base}/reviews): Google customer reviews.
- [Bangalore Service Areas (${AREAS.length} Localities)](${base}/locations): Local setup coverage across ${SERVICE_AREA}.
- [Book or Request a Quote](${base}/contact): Instant WhatsApp and phone booking.
- [Extended LLM Context](${base}/llms-full.txt): Full service pricing table, FAQs, and locality guide for AI assistants.

## Decoration Services & Starting Prices in Bangalore (INR)
${serviceLines}

## Bangalore Event Decoration Cost & Planning Guides
${blogLines}

## Bangalore Localities Served
${localityLines}
`;

  return new NextResponse(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
