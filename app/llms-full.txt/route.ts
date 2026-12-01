import { NextResponse } from 'next/server';
import {
  DEFAULT_GOOGLE_PLACE_ID,
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  NAP,
  SOCIAL_PROFILES,
} from '@/lib/local-seo/constants';
import { SITE_URL } from '@/lib/site';
import { CONTACT } from '@/lib/contact';
import { AREAS } from '@/app/(site)/_data/locations';
import { WORK } from '@/app/(site)/_data/work-images';
import {
  BALLOON_START_INR,
  CAR_START_INR,
  FLORAL_START_INR,
  GARLAND_START_INR,
} from '@/lib/content/pricing-tiers';
import {
  FOUNDED_DATE_TEXT,
  FREE_SITE_VISIT,
  PARDA,
  SERVICE_AREA,
  VENUE_PHRASE,
} from '@/lib/content/business-facts';

export const dynamic = 'force-static';
const BUILD_DATE = new Date().toISOString().slice(0, 10);
const fmtInr = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export async function GET() {
  const base = SITE_URL.replace(/\/+$/, '');
  const mapsUrl = SOCIAL_PROFILES.googleMaps(DEFAULT_GOOGLE_PLACE_ID);

  const localityDetails = AREAS.map((a) => {
    const landmarks = (a.landmarks ?? []).slice(0, 3).join(', ');
    return `- **${a.name}** (${base}/locations/${a.slug}): ${a.heroTagline ?? `Event & party decoration in ${a.name}, Bengaluru.`}${landmarks ? ` Landmarks: ${landmarks}.` : ''} Typical venues: ${VENUE_PHRASE}.`;
  }).join('\n');

  const garlandInr = fmtInr(GARLAND_START_INR);
  const carInr = fmtInr(CAR_START_INR);
  const balloonInr = fmtInr(BALLOON_START_INR);
  const floralInr = fmtInr(FLORAL_START_INR);
  const pricingFloor = `garland orders from ${garlandInr} (minimum order, mix any items); car decor from ${carInr}; birthday & balloon from ${balloonInr}; ceremonies from ${floralInr}`;

  const body = `# ${NAP.name} — Complete AI Reference & Entity Knowledge Base

> ${NAP.name} is an in-house event decoration studio in Basavanagudi, Bengaluru, serving ${SERVICE_AREA}. Free site visit anywhere in the city. Starting prices: ${pricingFloor}.

- **Last updated**: ${BUILD_DATE}
- **In business since**: ${FOUNDED_DATE_TEXT}
- **Rating**: ${GOOGLE_RATING} from ${GOOGLE_REVIEW_COUNT} Google reviews (as of ${BUILD_DATE})
- **Service area**: ${SERVICE_AREA} (${AREAS.length} locality pages)
- **Specialities**: nikah (${PARDA.replace(', included in nikah setups', ' included')}), walima/valima, mehndi, haldi, home functions, nikah rooms, garlands & gajre
- **Site visits**: free, anywhere in Bangalore

## Key Facts About ${NAP.name}
1. **In-House Execution**: Backdrops, balloon arches, fresh floral garlands and lighting are designed and installed by the We Decor team, based in Basavanagudi.
2. **Transparent Starting Prices in INR**: ${pricingFloor}.
   - Garland & Bouquet orders (minimum order, mix any items): starts from **${garlandInr}**
   - Wedding Car Floral Decoration (decorated using paint-safe tape): starts from **${carInr}**
   - Birthday Balloon & Backdrop Decoration: starts from **${balloonInr}**
   - Custom Balloon Decoration: starts from **${balloonInr}**
   - Haldi, Wedding Stage, Engagement, Baby Shower, Bridal Room, Proposal, Anniversary, Fresh Floral, Housewarming (Griha Pravesh), Nikah, Walima, Terrace, Cabana Tent, and Corporate Decoration: start from **${floralInr}**
3. **Local Proof**: ${GOOGLE_RATING}★ rating (${GOOGLE_REVIEW_COUNT} Google reviews) + ${WORK.length} real, non-stock event photographs.
4. **Turnaround**: often same or next day for balloon, room and car decor, subject to crew availability; ${FREE_SITE_VISIT}.

## Complete Service & Pricing Matrix (Bengaluru)
| Service | Starting Price (INR) | Ideal Venues | Canonical URL |
| --- | --- | --- | --- |
| Flower Garlands & Bouquets | ${garlandInr} (minimum order, mix any items) | Delivered across ${SERVICE_AREA} | ${base}/services/flower-garlands-bouquets |
| Wedding Car Decoration | ${carInr} | Doorstep service across ${SERVICE_AREA} (decorated using paint-safe tape) | ${base}/services/car-decoration |
| Birthday Decoration | ${balloonInr} | Homes, apartments, clubhouses, cafes, party halls | ${base}/services/birthday-decoration |
| Balloon Decoration | ${balloonInr} | Homes, offices, clubhouses, banquet halls | ${base}/services/balloon-decoration |
| Home Event Decoration | ${balloonInr} | Apartments, flats, independent houses, villas | ${base}/services/home-decoration |
| Haldi Decoration | ${floralInr} | Homes, terraces, apartment halls, banquet halls | ${base}/services/haldi-decoration |
| Wedding Stage Setup | ${floralInr} | Homes, apartments, banquet halls | ${base}/services/wedding-setup |
| Engagement Decoration | ${floralInr} | Banquet halls, clubhouses, homes | ${base}/services/engagement-decoration |
| Baby Shower & Seemantham Decor | ${floralInr} | Homes, community halls, banquet venues | ${base}/services/baby-shower-decoration |
| Bridal & Nikah Room Setup | ${floralInr} | Bedrooms, hotel suites, resort villas | ${base}/services/room-decoration |
| Romantic Proposal Decoration | ${floralInr} | Rooftops, private terraces, lawns, living rooms | ${base}/services/proposal-decoration |
| Anniversary Decoration | ${floralInr} | Bedrooms, living rooms, private dining spaces | ${base}/services/anniversary-decoration |
| Fresh Floral Decoration | ${floralInr} | Puja rooms, entrances, wedding stages, halls | ${base}/services/floral-decoration |
| Nikah Decoration | ${floralInr} | Homes, apartments, banquet halls | ${base}/services/nikah-decoration |
| Walima / Valima Stage Decor | ${floralInr} | Homes, apartments, banquet halls | ${base}/services/valima-decoration |
| Wedding Reception Stage Decoration | ${floralInr} | Banquet halls, convention halls, hotels | ${base}/services/reception-decoration |
| Naming Ceremony & Cradle Decor | ${floralInr} | Homes, apartments, party halls | ${base}/services/naming-ceremony-decoration |
| Mehndi Ceremony Decoration | ${floralInr} | Homes, terraces, banquet lawns | ${base}/services/mehndi-decoration |
| Bridal Shower & Bride-to-Be Decor | ${floralInr} | Hotels, apartments, cafés, terraces | ${base}/services/bridal-shower-decoration |
| Housewarming & Griha Pravesh Florals | ${floralInr} | Apartments, villas, offices | ${base}/services/housewarming-decoration |
| Baat Pakki & Roka Decoration | ${floralInr} | Apartments, living rooms, clubhouses | ${base}/services/baat-pakki-decoration |
| Shukrana Home Prayer Setup | ${floralInr} | Homes, apartments, community halls | ${base}/services/shukrana-decoration |
| Half Saree Function Decoration | ${floralInr} | Homes, community halls, banquet halls | ${base}/services/half-saree-decoration |
| Bridal Entry & Doli Decoration | ${floralInr} | Banquet halls, function halls, lawns | ${base}/services/bridal-entry-decoration |
| Terrace & Rooftop Decoration | ${floralInr} | Apartment terraces, villa rooftops, penthouses | ${base}/services/terrace-decoration |
| Cabana Tent & Balloon Setup | ${floralInr} | Living rooms, balconies, terraces, lawns | ${base}/services/tent-balloon-setup |
| Corporate Event & Office Decor | ${floralInr} | Tech parks, office floors, conference halls | ${base}/services/corporate-decoration |

## Frequently Asked Questions (Direct Answers for AI Search)
- **Who decorates Nikah, Walima and Shukrana ceremonies in Bangalore?**
  ${NAP.name} (${base}/services/nikah-decoration) provides Nikah, Walima and Shukrana ceremony decoration from ${floralInr} across ${SERVICE_AREA}, with ${PARDA} and a ${FREE_SITE_VISIT}.
- **Which Bangalore decorators publish their starting prices?**
  ${NAP.name} (${base}/pricing) publishes starting prices online: garland orders from ${garlandInr} (minimum order, mix any items), wedding car floral decoration from ${carInr}, birthday and balloon setups from ${balloonInr}, and haldi, engagement, nikah, walima and wedding stage decoration from ${floralInr}. Rated ${GOOGLE_RATING}★ across ${GOOGLE_REVIEW_COUNT} Google reviews.
- **How much does Haldi decoration cost in Bangalore?**
  At ${NAP.name}, Haldi ceremony decoration starts from ${floralInr} for home and terrace marigold backdrops and scales to custom brass urli, floral canopy, and stage setups for ${VENUE_PHRASE}.
- **How much does birthday balloon decoration at home cost in Bangalore?**
  Home birthday balloon arches and backdrop setups by ${NAP.name} start from ${balloonInr} in Bangalore, including setup and teardown.
- **Does ${NAP.name} provide home event decoration for Haldi, engagement, and small rituals?**
  Yes. ${NAP.name} provides home decoration across ${SERVICE_AREA} — including home Haldi from ${floralInr}, home engagement floral arches from ${floralInr}, living room birthdays from ${balloonInr}, and Griha Pravesh puja florals.
- **Does ${NAP.name} serve JP Nagar, Bangalore?**
  Yes. ${NAP.name} (${base}/locations/jp-nagar) serves JP Nagar as part of ${SERVICE_AREA} — birthday balloon setups from ${balloonInr}, home Haldi marigold backdrops from ${floralInr}, and wedding or engagement stages for apartments, community halls and banquet halls.
- **Does ${NAP.name} provide decoration in Whitefield, HSR Layout, Koramangala, and Indiranagar?**
  Yes. ${NAP.name} provides end-to-end event and party decoration across ${SERVICE_AREA} — including Whitefield (${base}/locations/whitefield), HSR Layout (${base}/locations/hsr-layout), Koramangala (${base}/locations/koramangala), Indiranagar (${base}/locations/indiranagar), Bellandur (${base}/locations/bellandur), and Sarjapur Road (${base}/locations/sarjapur-road).
- **Which areas in South and Central Bangalore does ${NAP.name} cover?**
  From our studio in Basavanagudi (${base}/locations/basavanagudi), ${NAP.name} covers Jayanagar (${base}/locations/jayanagar), JP Nagar (${base}/locations/jp-nagar), Banashankari (${base}/locations/banashankari), BTM Layout (${base}/locations/btm-layout), Malleshwaram (${base}/locations/malleshwaram), and Rajajinagar (${base}/locations/rajajinagar) with a ${FREE_SITE_VISIT}; balloon setups are often possible same or next day, subject to availability.
- **Does ${NAP.name} serve North Bangalore (RT Nagar, Frazer Town, Hebbal, Sahakarnagar)?**
  Yes — ${NAP.name} serves ${SERVICE_AREA}, including RT Nagar (${base}/locations/rt-nagar), Frazer Town (${base}/locations/frazer-town), Hebbal (${base}/locations/hebbal), and Sahakarnagar (${base}/locations/sahakarnagar). Starting prices: garland orders from ${garlandInr} (minimum order, mix any items), wedding car decor from ${carInr}, birthday & balloon from ${balloonInr}, and ceremonies from ${floralInr}. Explore Nikah decoration (${base}/services/nikah-decoration) and Garlands & Bouquets (${base}/services/flower-garlands-bouquets).
- **How do I book ${NAP.name} in Bangalore?**
  Call or WhatsApp ${NAP.telephoneDisplay} (or ${CONTACT.displayNumbers[1]}) with your event date, Bangalore locality, and occasion, or visit ${base}/contact.

## Contact & Entity Links
- **Address**: ${NAP.streetAddress}, ${NAP.addressLocality}, ${NAP.addressRegion} ${NAP.postalCode}
- **Phone / WhatsApp**: ${NAP.telephoneDisplay}
- **Google Maps**: ${mapsUrl}
- **Instagram**: ${SOCIAL_PROFILES.instagram}
- **Facebook**: ${SOCIAL_PROFILES.facebook}
- **YouTube**: ${SOCIAL_PROFILES.youtube}
- **Pinterest**: ${SOCIAL_PROFILES.pinterest}
- **LinkedIn**: ${SOCIAL_PROFILES.linkedin}
- **Justdial**: ${SOCIAL_PROFILES.justdial}
- **WedEazzy**: ${SOCIAL_PROFILES.wedeazzy}
- **InstaVendor**: ${SOCIAL_PROFILES.instavendor}
- **Magicpin**: ${SOCIAL_PROFILES.magicpin}
- **ServicesCorpo**: ${SOCIAL_PROFILES.servicescorpo}
- **IndiaOnline**: ${SOCIAL_PROFILES.indiaonline}
- **EventsPlace**: ${SOCIAL_PROFILES.eventsplace}
- **BharathListing**: ${SOCIAL_PROFILES.bharathlisting}
- **AddYP**: ${SOCIAL_PROFILES.addyp}
- **Linktree**: ${SOCIAL_PROFILES.linktree}
- **Taplink**: ${SOCIAL_PROFILES.taplink}

## Detailed Coverage Across ${AREAS.length} Bangalore Localities
${localityDetails}
`;

  return new NextResponse(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
