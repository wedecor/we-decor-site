import { HERO_IMAGES, HOME_PREVIEW_IMAGES, SERVICE_IMAGES } from '@/lib/images';
import type {
  DecorationServicePageConfig,
  HighIntentServiceSlug,
} from '@/lib/services/decoration-service-pages';
import { workForService, workUrl } from '@/app/(site)/_data/work-images';

const CATEGORY_TO_SERVICE: Record<string, string> = {
  engagement: 'engagement-decoration',
  wedding: 'wedding-decoration',
  haldi: 'haldi-decoration',
  birthday: 'birthday-decoration',
  'corporate event': 'corporate-decoration',
  corporate: 'corporate-decoration',
  'baby shower': 'baby-shower-decoration',
  'room decor': 'room-decoration',
  proposal: 'proposal-decoration',
  car: 'car-decoration',
  'naming-ceremony': 'naming-ceremony-decoration',
  reception: 'reception-decoration',
  roka: 'roka-decoration',
  valima: 'valima-decoration',
  mehndi: 'mehndi-decoration',
  'bridal-shower': 'bridal-shower-decoration',
  housewarming: 'housewarming-decoration',
  'baat-pakki': 'baat-pakki-decoration',
  shukrana: 'shukrana-decoration',
};

function img(category: string, index: number, caption: string) {
  const photos = workForService(CATEGORY_TO_SERVICE[category] ?? '');
  const src = photos[index] ? workUrl(photos[index]) : SERVICE_IMAGES.engagement;
  return { src, caption };
}

/**
 * Phase 3 high-intent landing pages — each config is unique (intro, FAQs, themes, pricing).
 * Routed via `/services/[slug]` through DECORATION_SERVICE_PAGES merge.
 */
export const HIGH_INTENT_SERVICE_PAGES: Record<HighIntentServiceSlug, DecorationServicePageConfig> =
  {
    'nikah-decoration': {
      slug: 'nikah-decoration',
      title: 'Nikah Decoration in Bangalore — From ₹5,000',
      description:
        'Nikah ceremony decoration in Bangalore from ₹5,000. Floral stages, Aqd signing tables, parda partitions and home or hall setups. 4.9★ (82 Google reviews).',
      serviceType: 'Nikah decoration',
      ogImage: HERO_IMAGES.arch,
      relatedHrefs: [
        '/services/valima-decoration',
        '/services/shukrana-decoration',
        '/services/baat-pakki-decoration',
        '/services/bridal-entry-decoration',
      ],
      eyebrow: 'Nikah ceremony · Bangalore',
      headline: 'Nikah Decoration in Bangalore',
      subheadline:
        'Floral Nikah stages, Aqd signing tables, parda partitions, and couple seating for homes, community halls, and Shadi Mahals.',
      storyTitle: 'Nikah setups',
      storyParagraphs: [],
      highlights: [],
      gallery: [],
      trustSignals: ['From ₹5,000', '4.9★ · 82 Google reviews'],
      waPrefill:
        "Hi We Decor! I'm planning a Nikah in Bangalore. Date: _____. Locality: _____. Venue type: _____.",
      compact: {
        galleryOrder: [
          'reception/reception-bengaluru-2025-09-26-1.webp',
          'reception/reception-bengaluru-2025-09-26-2.webp',
          'reception/reception-bengaluru-2025-09-26-4.webp',
          '/work/wedding/wedding-reception-floral-backdrop-bangalore.webp',
          '/work/wedding/wedding-entrance-flower-arch-decoration-bangalore.webp',
          'reception/reception-bengaluru-2026-03-01-1.webp',
          'reception/reception-bengaluru-2026-03-01-2.webp',
          'reception/reception-bengaluru-2026-03-01-4.webp',
        ],
        whatWeSetUp: [
          {
            label: 'Floral Nikah stage',
            detail: '8×8 ft to 16×10 ft white, ivory, and rose floral backdrop frame.',
          },
          {
            label: 'Aqd signing table',
            detail: 'Decorated Nikah Nama table with floral runner and pen tray.',
          },
          {
            label: 'Parda partition',
            detail: 'Freestanding sheer drape divider with floral tie-backs when required.',
          },
          {
            label: 'Couple and elder seating',
            detail: 'Tufted diwan or high-back chairs with clear sightlines for Qazi and family.',
          },
          {
            label: 'Entrance arch',
            detail: 'Floral welcome arch at the hall door, courtyard, or home gate.',
          },
        ],
        packages: [
          {
            name: 'Home Nikah Setup',
            priceLabel: 'From ₹5,000',
            inclusions: [
              '8×8 ft white drape and fresh rose backdrop',
              'Aqd signing table styling',
              'Compact parda screen if needed',
              'Freestanding setup and teardown',
            ],
          },
          {
            name: 'Community Hall Nikah',
            priceLabel: 'Custom quote on WhatsApp',
            inclusions: [
              '12×8 ft floral arch and stage drapes',
              'Couple diwan and Aqd table setup',
              'Warm focus lighting',
              'Entrance welcome stand',
            ],
          },
          {
            name: 'Shadi Mahal Nikah Stage',
            priceLabel: 'Custom quote on WhatsApp',
            inclusions: [
              '16×10 ft multi-arch floral stage',
              'Full parda partition and elder seating zone',
              'Entrance floral arch and aisle markers',
              'Early-morning crew load-in and strike',
            ],
          },
        ],
        recentSetup: {
          areaAndDate: 'A stage we built · Bengaluru · September 2025',
          summary:
            'In September 2025, we built an indoor stage in Bengaluru with teal-blue drapes, three gold arch frames covered in white and red roses, crystal chandeliers, and a white-and-gold tufted diwan.',
        },
        bookingSteps: [
          'Share your Nikah date, locality, and venue photos on WhatsApp.',
          'Choose your stage size, parda requirement, and confirm the fixed quote on WhatsApp.',
          'Our crew arrives ahead of the Aqd slot and clears up after the ceremony.',
        ],
      },
      faqs: [
        {
          question: 'How much does Nikah decoration cost in Bangalore?',
          answer:
            'Home Nikah setups start from ₹5,000 for a floral backdrop and Aqd table. Community hall and Shadi Mahal stages cost more depending on stage width, flower volume, and parda partitions.',
        },
        {
          question: 'Do you set up parda partitions for the Nikah ceremony?',
          answer:
            'Yes. We bring freestanding white or ivory drape dividers with floral accents so men and women seating areas stay separate without blocking stage visibility.',
        },
        {
          question: 'Is an Aqd signing table included?',
          answer:
            'Yes. We style a compact signing table with floral accents and clear space for the Qazi, witnesses, and Nikah Nama.',
        },
        {
          question: 'Can you set up in apartments or older houses without wall damage?',
          answer:
            'Yes. All frames stand on weighted bases with zero nails or tape, and fold flat to fit narrow staircases.',
        },
        {
          question: 'How early do you install for a morning or afternoon Nikah?',
          answer:
            'Home setups take around 2 hours. Shadi Mahal stages take 3 to 4 hours, so we arrive early to finish before guests arrive.',
        },
      ],
    },
    'balloon-decoration': {
      slug: 'balloon-decoration',
      compact: {
        whatWeSetUp: [
          {
            label: 'Organic balloon arch',
            detail: 'Mixed-size balloon garland over a door or backdrop.',
          },
          {
            label: 'Balloon ring backdrop',
            detail: 'Circular frame covered in balloons, 6 ft to 8 ft.',
          },
          {
            label: 'Garlands for stairs and doors',
            detail: 'Balloon strings along railings and doorways.',
          },
          { label: 'Foil letters and numbers', detail: 'Names, ages or short messages.' },
          { label: 'Freestanding frames', detail: 'No nails or tape on your walls.' },
        ],
        packages: [
          {
            name: 'Balloon Garland',
            priceLabel: 'From ₹3,000',
            inclusions: ['Balloon garland backdrop', 'Foil letters', 'Setup and teardown'],
          },
          {
            name: 'Full Balloon Backdrop',
            priceLabel: 'Custom quote on WhatsApp',
            inclusions: [
              'Ring or arch backdrop',
              'Floor balloon bunches',
              'Neon or name board',
              'Entry balloons',
            ],
          },
        ],
        recentSetup: {
          areaAndDate: 'Ulsoor · October 2025',
          summary:
            'In October 2025, we set up a circular balloon ring in red and metallic gold in Ulsoor, with a small neon sign at the centre.',
        },
        bookingSteps: [
          'Send the date, area and your colours on WhatsApp.',
          'Pick the arch or ring design and confirm the fixed quote on WhatsApp.',
          'We set up before guests arrive and clear up after.',
        ],
        galleryOrder: [
          'bridal-shower/bridal-shower-ulsoor-2025-10-11-1.webp',
          'bridal-shower/bridal-shower-bengaluru-2026-04-04-1.webp',
          'birthday/birthday-bengaluru-2025-07-23-1.webp',
          'birthday/birthday-bengaluru-2025-06-16-1.webp',
        ],
      },
      title: 'Balloon Decoration in Bangalore — From ₹3,000',
      description:
        'Balloon decoration in Bangalore from ₹3,000 — organic arches, ring backdrops & home or clubhouse party setups. 4.9★ (82 Google reviews). Free quote.',
      serviceType: 'Balloon decoration',
      ogImage: SERVICE_IMAGES.tentBalloon,
      eyebrow: 'Balloon styling · Bangalore',
      headline: 'Balloon Decoration in Bangalore — Arches, Rings & Garlands',
      subheadline:
        'Balloon arches, ring backdrops and garlands for birthdays, bridal showers and home parties, on freestanding frames with no wall drilling.',
      storyTitle: 'Measure the wall before choosing the colours',
      storyParagraphs: [
        'A balloon setup looks best when its proportions suit the room. We check the usable wall, ceiling height, lift access and whether the venue permits fixtures before recommending an arch, garland or freestanding photo zone.',
        'A child’s party can be bright and character-led; an adult milestone may call for muted mattes or chrome accents. Send the cake, outfit or invitation reference and we will build the palette around it.',
      ],
      highlights: [
        {
          title: 'Organic garlands & arches',
          description: 'Mixed balloon sizes with intentional negative space for modern photos.',
        },
        {
          title: 'Chrome & matte mixes',
          description:
            'Fashion-led palettes — champagne, sage, blush — beyond primary colours only.',
        },
        {
          title: 'Kids & adult themes',
          description: 'Cartoon characters when requested, or refined adult styles for milestones.',
        },
        {
          title: 'Tent-friendly builds',
          description: 'Compatible with outdoor tents and lawns when weather windows allow.',
        },
      ],
      gallery: [
        img('birthday', 1, 'Organic balloon garland for a home birthday, Bengaluru'),
        img('birthday', 2, 'Entrance balloon arch styled for apartment lobby height'),
        img('corporate event', 0, 'Brand-colour balloon accents for a city corporate gathering'),
      ],
      trustSignals: ['Same-week balloon installs', 'Helium optional', 'Theme colour matching'],
      waPrefill:
        'Hi We Decor! I need balloon styling in Bangalore. Occasion: _____. Date: _____. Venue and ceiling height: _____. Colour reference: _____.',
      whyChooseUsEyebrow: 'Why hosts pick our balloon styling',
      whyChoose: [
        {
          title: 'Structure over volume',
          text: 'We focus on shape and colour rhythm so the install photographs cleanly from phone cameras.',
        },
        {
          title: 'Venue-safe methods',
          text: 'No damage-prone tape on society walls — we prefer freestanding frames and approved hanging points.',
        },
        {
          title: 'Heat-aware timing',
          text: 'Outdoor Bengaluru installs are sequenced so balloons are finished close to guest arrival.',
        },
      ],
      styles: [
        {
          title: 'Organic cloud garland',
          description: 'Asymmetric clusters along walls or dessert tables.',
        },
        {
          title: 'Classic ring arch',
          description: 'Circular or half-moon frames for cake and couple photos.',
        },
        {
          title: 'Column & pathway',
          description: 'Entry columns guiding guests into the main party zone.',
        },
        {
          title: 'Chrome luxe mix',
          description: 'Metallic accents for anniversaries and adult milestones.',
        },
      ],
      idealOccasions: [
        'Kids birthdays',
        'Teen & adult birthdays',
        'Gender reveals',
        'Naming ceremonies',
        'Corporate pop-ups',
        'Bridal shower accents',
      ],
      included: [
        'Theme and colour consultation',
        'Balloon arch or garland (as quoted)',
        'Base frames / weights',
        'On-site install',
        'Teardown or handover instructions',
        'Optional foil / character accents',
      ],
      howWeCustomize: [
        {
          title: 'Room measurements',
          description:
            'Usable wall width, ceiling height and cake-table position determine the shape and scale.',
        },
        {
          title: 'Colour direction',
          description:
            'We build the palette around an invitation, cake, outfit or brand reference.',
        },
        {
          title: 'Occasion and age',
          description:
            'A child’s party, milestone birthday and corporate gathering call for different finishes and focal points.',
        },
        {
          title: 'Venue-safe construction',
          description:
            'Society rules and fixture restrictions guide whether we use freestanding frames, weights or approved hanging points.',
        },
        {
          title: 'Finish selection',
          description:
            'Matte, chrome, foil, character and helium elements are chosen for the desired look and event conditions.',
        },
      ],
      popularDecorationOptions: [
        {
          title: 'Organic balloon garland',
          description: 'An asymmetric arrangement around a cake table or focal wall.',
        },
        {
          title: 'Freestanding arch',
          description: 'A venue-safe photo frame for homes, clubhouses and entrances.',
        },
        {
          title: 'Columns and entry markers',
          description: 'Balloon structures that guide guests into the celebration.',
        },
        {
          title: 'Tabletop accents',
          description: 'Smaller clusters for dessert, gift or welcome tables.',
        },
      ],
      suitableVenues: [
        'Apartment living rooms',
        'Community clubhouses',
        'Private party halls',
        'Cafés with vendor approval',
        'Covered lawns',
      ],
      optionalAddOns: [
        'Same-day balloon decoration Bangalore',
        'Chrome & pastel organic balloon garlands',
        'Cake pedestal plinths',
        'Foil number or letter accents',
        'Character cut-outs',
        'Cake-table styling',
        'Helium balloons',
        'Welcome-board styling',
      ],
      budgetConsiderations: {
        intro:
          'Balloon styling is quoted as a custom scope, not one-size-fits-all bundles, based on the venue, design and materials you choose.',
        points: [
          {
            title: 'Span and coverage',
            description:
              'A single photo zone uses fewer balloons and structures than multiple areas or a long entrance.',
          },
          {
            title: 'Balloon finishes and accents',
            description:
              'Chrome, foil, helium, custom elements and layered colours affect material requirements.',
          },
          {
            title: 'Build and access time',
            description:
              'Ceiling height, outdoor weighting, lift access and venue setup windows affect installation labour.',
          },
        ],
      },
      bookingProcess: [
        {
          step: 'Send venue details',
          detail:
            'Share the date, occasion, room photos, ceiling height and any colour references.',
        },
        {
          step: 'Choose a direction',
          detail: 'We suggest a proportionate balloon treatment for the space and guest flow.',
        },
        {
          step: 'Approve the quote',
          detail: 'The final scope lists the selected structures, colours and optional accents.',
        },
        {
          step: 'Confirm access',
          detail: 'We align vendor entry and setup timing with the venue or society.',
        },
      ],
      setupTimeline: [
        {
          step: 'Pre-event check',
          detail: 'Measurements, fixture rules and materials are confirmed before the event day.',
        },
        {
          step: 'On-site build',
          detail: 'The arrangement is assembled and secured within the agreed venue window.',
        },
        {
          step: 'Handover or teardown',
          detail:
            'We provide care guidance or remove the installation according to the agreed plan.',
        },
      ],
      themes: [
        {
          name: 'Pastel dream',
          description: 'Blush, mint, and cream for first birthdays and baby showers.',
        },
        {
          name: 'Primary play',
          description: 'Bold reds, blues, and yellows for energetic kids parties.',
        },
        {
          name: 'Black-gold chrome',
          description: 'Adult birthday and anniversary drama under warm lights.',
        },
        {
          name: 'Brand colours',
          description: 'Matched pantones for launches and office celebrations.',
        },
      ],
      areasIntro:
        'Setup access and ceiling heights differ by venue; these are common service areas.',
      relatedHrefs: [
        '/services/birthday-decoration',
        '/services/tent-balloon-setup',
        '/services/baby-shower-decoration',
        '/services/home-decoration',
      ],
      ctaBody:
        'Send your occasion, venue photos, ceiling height if known and colour reference for a suitable balloon plan.',
      faqs: [
        {
          question: 'Will a balloon arch fit our apartment or clubhouse ceiling?',
          answer:
            'We size the arch to the usable height in your photos and use lower, fuller shapes where ceilings or lifts are restrictive. A freestanding frame is often safer than attaching balloons to walls.',
        },
        {
          question: 'Can you match balloon colours to a cake or invitation?',
          answer:
            'Yes. Send a reference image and we will propose the closest available balloon shades, including matte and chrome options. Exact screen colours can vary, so we confirm the palette before setup.',
        },
        {
          question: 'Which balloon setup is best on a tight budget?',
          answer:
            'A compact cake-table garland or one photo-zone cluster puts the visual focus where guests take pictures. It uses fewer materials than decorating every wall or entrance.',
        },
        {
          question: 'What makes a premium balloon installation different?',
          answer:
            'Premium looks usually use a larger frame, layered balloon sizes, specialty finishes and coordinated accents. We can reserve that density for the photo zone while keeping the rest of the venue simple.',
        },
        {
          question: 'Can balloons be installed outdoors?',
          answer:
            'Only after reviewing sun, wind and shade. Outdoor builds are weighted and completed close to the event; in exposed spaces we may recommend a smaller, more stable arrangement.',
        },
      ],
    },

    'baby-shower-decoration': {
      slug: 'baby-shower-decoration',
      title: 'Baby Shower Decoration in Bangalore — From ₹5,000',
      description:
        'Baby shower and Seemantham decoration in Bangalore from ₹5,000. Fresh floral stages, balloon backdrops and home setups. 4.9★ (82 Google reviews). Free quote.',
      serviceType: 'Baby shower decoration',
      ogImage: HERO_IMAGES.engagement,
      relatedHrefs: [
        '/services/naming-ceremony-decoration',
        '/services/balloon-decoration',
        '/services/floral-decoration',
        '/services/home-decoration',
      ],
      eyebrow: 'Baby shower & Seemantham · Bangalore',
      headline: 'Baby Shower & Seemantham Decoration in Bangalore',
      subheadline:
        'Marigold Seemantham backdrops, pastel balloon arches, and blessing-chair styling for homes and clubhouses.',
      storyTitle: 'Baby shower setups',
      storyParagraphs: [],
      highlights: [],
      gallery: [],
      trustSignals: ['From ₹5,000', '4.9★ · 82 Google reviews'],
      waPrefill:
        "Hi We Decor! I'm planning a baby shower / Seemantham in Bangalore. Date: _____. Locality: _____.",
      compact: {
        whatWeSetUp: [
          {
            label: 'Seemantham or balloon backdrop',
            detail: '8×8 ft marigold and jasmine wall or pastel Oh Baby balloon ring.',
          },
          {
            label: 'Blessing chair or sofa',
            detail: 'Cushioned chair or sofa framing where elders sit with the mother-to-be.',
          },
          {
            label: 'Welcome easel and signage',
            detail: 'Custom welcome board or neon Oh Baby sign at the room entrance.',
          },
          {
            label: 'Cake and gift table',
            detail: 'Dressed side table for cake cutting, fruit trays, and return gifts.',
          },
          {
            label: 'Zero-damage stands',
            detail: 'Weighted freestanding frames safe for painted apartment walls.',
          },
        ],
        packages: [
          {
            name: 'Home Seemantham or Balloon Ring',
            priceLabel: 'From ₹5,000',
            inclusions: [
              '8×8 ft floral or pastel balloon backdrop',
              'Blessing-chair framing',
              'Oh Baby sign or floral header',
              'Freestanding setup and teardown',
            ],
          },
          {
            name: 'Apartment Clubhouse Setup',
            priceLabel: 'Custom quote on WhatsApp',
            inclusions: [
              '10×8 ft floral and drape backdrop',
              'Cake-table styling and side pedestals',
              'Welcome easel at the hall door',
              'Warm focus lighting',
            ],
          },
          {
            name: 'Banquet Baby Shower Stage',
            priceLabel: 'Custom quote on WhatsApp',
            inclusions: [
              '12×8 ft+ custom floral or balloon stage',
              'Couple or mother-to-be sofa styling',
              'Entrance arch and photo corner',
              'Full setup and cleanup crew',
            ],
          },
        ],
        recentSetup: {
          areaAndDate: 'Basavanagudi · July 2025',
          summary:
            'In July 2025, we decorated a baby shower backdrop in Basavanagudi with pastel balloons and warm lighting for an indoor family celebration.',
        },
        bookingSteps: [
          'Send your event date, locality, and room or clubhouse photos on WhatsApp.',
          'Pick a Seemantham floral or pastel balloon style and confirm the fixed quote on WhatsApp.',
          'We install in 90 minutes to 2 hours and clear up after the ceremony.',
        ],
      },
      faqs: [
        {
          question: 'How much does baby shower or Seemantham decoration cost in Bangalore?',
          answer:
            'Home baby shower and Seemantham setups start from ₹5,000. Larger clubhouse or banquet stages with extra floral density and entrance arches cost more.',
        },
        {
          question: 'Do you do both traditional Seemantham and modern balloon themes?',
          answer:
            'Yes. We build traditional marigold, jasmine, and mango-leaf backdrops as well as pastel balloon rings with Oh Baby signage.',
        },
        {
          question: 'Can you set up inside an apartment living room?',
          answer:
            'Yes. Our frames sit cleanly behind your sofa or dining area with weighted bases and zero wall nails or tape.',
        },
        {
          question: 'How early should I book?',
          answer:
            'Book 5 to 7 days ahead for weekend clubhouse dates, or message us 2 to 3 days before for home setups.',
        },
      ],
    },
    'anniversary-decoration': {
      slug: 'anniversary-decoration',
      compact: {
        whatWeSetUp: [
          {
            label: 'Milestone backdrop',
            detail: 'Floral arch with a printed panel for the names or years.',
          },
          { label: 'Couple seating', detail: 'Cane bench or sofa in front of the backdrop.' },
          {
            label: 'Floral photo frame',
            detail: 'Large frame covered in flowers for family photos.',
          },
          { label: 'Cake table', detail: 'Styled table with flowers for the cake cutting.' },
          {
            label: 'Room surprise',
            detail: 'Bedroom or dinner-corner décor, if you want it private.',
          },
        ],
        packages: [
          {
            name: 'Home Anniversary Backdrop',
            priceLabel: 'From ₹5,000',
            inclusions: ['Floral arch with name panel', 'Couple seating', 'Setup and teardown'],
          },
          {
            name: '25th or 50th Party',
            priceLabel: 'Custom quote on WhatsApp',
            inclusions: [
              'Milestone stage backdrop',
              'Floral photo frame',
              'Cake table styling',
              'Entry flowers',
            ],
          },
        ],
        recentSetup: {
          areaAndDate: 'Puttenahalli · March 2026',
          summary:
            'In March 2026, we set up a 50th wedding anniversary backdrop in Puttenahalli with a pink-and-white floral arch, a printed "50th Marriage Anniversary" panel and a cane bench for the couple.',
        },
        bookingSteps: [
          'Send the date, venue and the names or years on WhatsApp.',
          'Pick the design and confirm the fixed quote on WhatsApp.',
          'We set up before guests arrive and clear up after.',
        ],
        galleryOrder: [
          'anniversary/anniversary-puttenahalli-2026-03-11-2.webp',
          'anniversary/anniversary-jayanagar-2026-07-12-1.webp',
          'anniversary/anniversary-puttenahalli-2026-03-11-3.webp',
          'anniversary/anniversary-puttenahalli-2026-03-11-4.webp',
          'anniversary/anniversary-jayanagar-2026-07-12-2.webp',
        ],
      },
      title: 'Anniversary Decoration in Bangalore — From ₹5,000',
      description:
        'Anniversary decoration in Bangalore from ₹5,000 — romantic room surprises, cabana setups, floral backdrops & milestone party decor. 4.9★ rated.',
      serviceType: 'Anniversary decoration',
      ogImage: SERVICE_IMAGES.roomDecor,
      eyebrow: 'Anniversary celebrations · Bangalore',
      headline: 'Anniversary Decoration in Bangalore',
      subheadline:
        'Milestone backdrops, floral photo frames, couple seating and room surprises for 25th, 50th and every anniversary in between.',
      storyTitle: 'The logistics behind a quiet reveal',
      storyParagraphs: [
        'An anniversary surprise works when the timing is invisible. We confirm when your partner will be out, how the team can enter, and where the first reveal should happen before we choose flowers, lights or a memory display.',
        'For two people, a focused room or balcony can feel more special than a crowded build. For family milestones, we can scale to a guest-facing backdrop and seating zone while keeping the couple at the centre.',
      ],
      highlights: [
        {
          title: 'Private dining stages',
          description:
            'Table canopies, chair backs, and runner florals for two or a small family table.',
        },
        {
          title: 'Bedroom & living reveals',
          description: 'Surprise setups timed to when your partner walks through the door.',
        },
        {
          title: 'Photo letter walls',
          description: 'Year numerals and memory-photo frames without clutter.',
        },
        {
          title: 'Evening lighting',
          description: 'Warm LEDs and candles (safe holders) for after-dusk Bengaluru dinners.',
        },
      ],
      gallery: [
        img('room decor', 1, 'Romantic room styling for an anniversary evening at home'),
        img('engagement', 1, 'Floral frame suited to couple anniversary portraits'),
        img('wedding', 1, 'Soft reception-inspired accents for vow renewals'),
      ],
      trustSignals: ['Surprise logistics OK', 'Evening installs', 'Couple-first layouts'],
      waPrefill:
        'Hi We Decor! I need an anniversary surprise in Bangalore. Year: _____. Date: _____. Return time: _____. Venue: _____.',
      whyChooseUsEyebrow: 'Why couples choose us',
      whyChoose: [
        {
          title: 'Surprise-capable teams',
          text: 'We coordinate alternate parking and quiet installs when one partner must stay unaware.',
        },
        {
          title: 'Scaled to the milestone',
          text: 'First-year sweetness and 25th-year grandeur use different density and formality — we do not copy-paste.',
        },
        {
          title: 'Neighbour-aware timing',
          text: 'Bengaluru apartment rules and noise sensitivity guide when hammers and ladders appear.',
        },
      ],
      styles: [
        {
          title: 'Candlelit canopy',
          description: 'Over-table fabric and soft florals for private dinners.',
        },
        {
          title: 'Rose pathway',
          description: 'Petal accents and low markers leading to a reveal room.',
        },
        {
          title: 'Memory gallery',
          description: 'Photo clips and year numbers framed with fairy lights.',
        },
        {
          title: 'Clubhouse vow renewal',
          description: 'Wider stage looks for family gatherings.',
        },
      ],
      idealOccasions: [
        'Home anniversary dinners',
        'Bedroom surprise décor',
        'Balcony private dining',
        'Silver / golden jubilees',
        'Vow renewal parties',
      ],
      included: [
        'Milestone consultation',
        'Focal décor zone (table / backdrop / room)',
        'Lighting accents as quoted',
        'Fresh or premium silk florals (specified)',
        'Timed install for surprises',
        'Teardown plan',
      ],
      howWeCustomize: [
        {
          title: 'Surprise timing',
          description:
            'We plan entry, parking and installation around the return time and the discretion you need.',
        },
        {
          title: 'Room and venue fit',
          description:
            'Bedroom, balcony, living room and clubhouse layouts each need a different focal treatment.',
        },
        {
          title: 'Milestone personality',
          description:
            'Your anniversary year, memories and preferred level of formality guide the styling direction.',
        },
        {
          title: 'Guest-scale design',
          description:
            'A dinner for two stays focused, while family milestones can include a guest-facing photo area.',
        },
        {
          title: 'Materials for the moment',
          description:
            'Flowers, warm lighting, photographs and table details are selected around the desired atmosphere.',
        },
      ],
      popularDecorationOptions: [
        {
          title: 'Candlelight dinner setup at home & terrace',
          description:
            'A styled candlelight table with warm lighting and restrained florals for two or a small family in Bangalore.',
        },
        {
          title: 'Balcony reveal',
          description: 'Low, space-aware lighting and floral details that preserve safe movement.',
        },
        {
          title: 'Memory display',
          description: 'Photos and milestone numerals arranged as a clean focal point.',
        },
        {
          title: 'Family backdrop',
          description: 'A larger photo-facing area for a clubhouse or home gathering.',
        },
      ],
      suitableVenues: [
        'Apartment homes',
        'Private balconies',
        'Community clubhouses',
        'Private dining rooms',
        'Hotel banquet rooms',
      ],
      optionalAddOns: [
        'Photo display styling',
        'Milestone numerals',
        'Table setting accents',
        'Fresh florals',
        'LED candlelight',
      ],
      budgetConsiderations: {
        intro:
          'Anniversary décor is planned and quoted to your exact surprise or celebration scope, never sold as one-size-fits-all bundles.',
        points: [
          {
            title: 'Coverage and guest count',
            description:
              'One reveal zone has a different scope from styling a dining table, entrance and family photo area.',
          },
          {
            title: 'Selected materials',
            description:
              'Fresh flowers, lighting, custom photo details and furniture treatments influence the material plan.',
          },
          {
            title: 'Discreet installation',
            description:
              'Timed access, parking constraints and late-evening setup can affect crew time.',
          },
        ],
      },
      bookingProcess: [
        {
          step: 'Share the surprise plan',
          detail: 'Send the date, return time, venue photos and whether guests will join.',
        },
        {
          step: 'Plan the reveal',
          detail: 'We identify the first-view point, entry route and areas to keep clear.',
        },
        {
          step: 'Confirm the design scope',
          detail: 'You receive a tailored material list and quote for the agreed zones.',
        },
        {
          step: 'Coordinate access',
          detail: 'We confirm a discreet installation window and day-of contact.',
        },
      ],
      setupTimeline: [
        {
          step: 'Before the date',
          detail: 'Access, design and surprise logistics are confirmed privately.',
        },
        {
          step: 'Timed installation',
          detail: 'The team sets up within the agreed window before the reveal.',
        },
        {
          step: 'After the celebration',
          detail: 'Teardown is handled at the agreed time, with minimal disruption.',
        },
      ],
      themes: [
        {
          name: 'Classic red rose',
          description: 'Timeless romance for evenings and photograph-heavy reveals.',
        },
        {
          name: 'Champagne dusk',
          description: 'Gold, ivory, and soft brown tones for mature milestones.',
        },
        {
          name: 'Garden terrace',
          description: 'Greenery and white blooms for outdoor dining.',
        },
        {
          name: 'Neon year mark',
          description: 'Modern numeral accents for younger couples.',
        },
      ],
      areasIntro: 'We plan home and venue anniversary surprises in these service areas.',
      relatedHrefs: [
        '/services/room-decoration',
        '/services/proposal-decoration',
        '/services/home-decoration',
        '/services/floral-decoration',
      ],
      ctaBody:
        'Send the anniversary year, the surprise window and photos of the intended room for a discreet setup plan.',
      faqs: [
        {
          question: 'Can you install while my partner is out?',
          answer:
            'Yes. Share a reliable return window, entry instructions and a cover plan if needed. We schedule the install so the reveal is ready without drawing attention in the building.',
        },
        {
          question: 'What anniversary décor works for a small balcony?',
          answer:
            'A compact dining table treatment, low lights and a focused floral detail usually work better than a large arch. We keep the door path and railing clearance usable.',
        },
        {
          question: 'Can the décor include wedding photos or a milestone number?',
          answer:
            'Yes. Provide the prints or digital files early and we will plan a clean memory display or numeral accent that does not compete with the couple photographs.',
        },
        {
          question: 'What is the most budget-conscious anniversary setup?',
          answer:
            'One room or balcony focal zone with lighting and selected floral accents gives a strong reveal for two. It is more practical than spreading small elements through the entire home.',
        },
        {
          question: 'How does a premium family anniversary differ?',
          answer:
            'For a larger milestone, we can create a guest-facing backdrop, couple seating, entrance touch and table details. Materials and timing are scoped after venue access is confirmed.',
        },
      ],
    },

    'proposal-decoration': {
      slug: 'proposal-decoration',
      compact: {
        whatWeSetUp: [
          { label: 'Heart arch', detail: '6 ft to 8 ft heart frame covered in fresh roses.' },
          { label: 'Marry Me sign', detail: 'Neon or marquee light letters.' },
          { label: 'Rose petal path', detail: 'Petals and carpet leading to the spot.' },
          {
            label: 'Candles and fairy lights',
            detail: 'Pillar candles and warm lights around the setup.',
          },
          {
            label: 'Ring moment spot',
            detail: 'A clear spot in front of the arch for the question and photos.',
          },
        ],
        packages: [
          {
            name: 'Home or Terrace Proposal',
            priceLabel: 'From ₹5,000',
            inclusions: [
              'Marry Me sign',
              'Petal path',
              'Candles and fairy lights',
              'Setup and teardown',
            ],
          },
          {
            name: 'Rooftop Heart Arch',
            priceLabel: 'Custom quote on WhatsApp',
            inclusions: ['Rose heart arch', 'Marry Me sign', 'Red carpet with petals', 'Candles'],
          },
          {
            name: 'Full Surprise Reveal',
            priceLabel: 'Custom quote on WhatsApp',
            inclusions: [
              'Heart arch and tent',
              'Photo-ready lighting',
              'Coordination with your timing',
              'Quiet removal after',
            ],
          },
        ],
        recentSetup: {
          areaAndDate: 'Ashok Nagar · April 2026',
          summary:
            'In April 2026, we set up a rooftop proposal in Ashok Nagar with a tall heart-shaped arch of pink and white roses, flowers at its base and pillar candles across the floor.',
        },
        bookingSteps: [
          'Send the date, venue and how you plan the surprise on WhatsApp.',
          'Pick the setup and confirm the fixed quote on WhatsApp.',
          'We finish before you arrive and stay out of sight.',
        ],
        galleryOrder: [
          'proposal/proposal-ashok-nagar-2026-04-10-1.webp',
          'proposal/proposal-bengaluru-2025-09-11-1.webp',
          'proposal/proposal-bengaluru-2025-09-13-1.webp',
          'proposal/proposal-bengaluru-2025-12-13-1.webp',
          'proposal/proposal-electronic-city-2025-10-15-1.webp',
          '/work/proposal/marry-me-neon-proposal-decoration-bangalore.webp',
          '/work/proposal/candlelight-rooftop-proposal-setup-bangalore.webp',
          '/work/proposal/romantic-terrace-proposal-cabana-bangalore.webp',
        ],
      },
      title: 'Proposal Decoration in Bangalore — From ₹5,000',
      description:
        'Romantic proposal decoration in Bangalore from ₹5,000 — Marry Me neon backdrops, fairy-lit cabanas, rose pathways & terrace surprises. 4.9★ rated.',
      serviceType: 'Proposal decoration',
      ogImage: SERVICE_IMAGES.engagement,
      eyebrow: 'Proposal planning · Bangalore',
      headline: 'Proposal Decoration in Bangalore — Marry Me Setups',
      subheadline:
        'Rose heart arches, Marry Me signs, petal paths and candles for rooftops, terraces and living rooms across Bengaluru.',
      storyTitle: 'Plan the reveal before the petals',
      storyParagraphs: [
        'A proposal setup has one job: make room for the question and the reaction. We confirm the entrance route, the exact moment you want to reveal the décor, and a clear camera position before placing the focal frame.',
        'A small indoor corner can be more private and budget-aware than a large install. For a premium terrace or venue plan, we coordinate permission, weather backup and space for friends or family to appear after the yes.',
      ],
      highlights: [
        {
          title: 'Minute-level timing',
          description: 'Install windows synced to arrivals, restaurant slots, and photo teams.',
        },
        {
          title: 'Hidden-guest ready',
          description: 'Layouts that conceal friends/family until after the yes.',
        },
        {
          title: 'Compact statement pieces',
          description: 'Arches and petal work that photograph large without huge footprints.',
        },
        {
          title: 'Venue liaison support',
          description: 'We follow café/hotel rules so proposals are not shut down mid-setup.',
        },
      ],
      gallery: [
        img('engagement', 2, 'Proposal-ready floral frame for a Bengaluru terrace'),
        img('room decor', 2, 'Intimate indoor proposal corner with soft lighting'),
        img('engagement', 0, 'Romantic backdrop suitable for ring photographs'),
      ],
      trustSignals: ['NDA-friendly planning', 'Photographer coordination', 'Venue-rule respect'],
      waPrefill:
        'Hi We Decor! I am planning a discreet proposal in Bangalore. Date: _____. Venue type: _____. Arrival time: _____. Photographer: _____.',
      whyChooseUsEyebrow: 'Why proposers trust us',
      whyChoose: [
        {
          title: 'Operational secrecy',
          text: 'Alternate chats, cover stories with building staff, and quiet installs are part of the job.',
        },
        {
          title: 'Photo angles first',
          text: 'We block a clear shot for photographers and leave the ring hand unobstructed.',
        },
        {
          title: 'Backup plans',
          text: 'Rain and late arrivals happen — we keep a compacted indoor alternative when risk is high.',
        },
      ],
      styles: [
        {
          title: 'Marry me petal aisle',
          description: 'Floor pathway leading to a small focal wall.',
        },
        {
          title: 'Terrace arch',
          description: 'Lightweight arch with fairylights for skyline views.',
        },
        {
          title: 'Indoor canopy',
          description: 'Ceiling drapes for living rooms after sunset.',
        },
        {
          title: 'Restaurant takeover',
          description: 'Table florals and a discreet backdrop for private dining.',
        },
      ],
      idealOccasions: [
        'Rooftop proposals',
        'Home living-room surprises',
        'Restaurant private corners',
        'Garden / lawn proposals',
        'Post-proposal family reveals',
      ],
      included: [
        'Confidential planning call',
        'Focal décor install',
        'Lighting accents',
        'Petals / floral accents as quoted',
        'On-site standby until moment (as agreed)',
        'Rapid teardown option',
      ],
      howWeCustomize: [
        {
          title: 'Reveal choreography',
          description:
            'We plan the arrival route, exact reveal moment and photographer position before choosing décor.',
        },
        {
          title: 'Venue permissions',
          description:
            'Home, terrace, restaurant and hotel plans are shaped around approved access and décor limits.',
        },
        {
          title: 'Privacy and guests',
          description:
            'The layout can keep the moment private or reserve room for friends and family after the yes.',
        },
        {
          title: 'Style and materials',
          description:
            'Petals, florals, lighting and signage are selected around your story and the setting.',
        },
        {
          title: 'Weather-aware choices',
          description:
            'Outdoor concepts include practical consideration of wind, rain and an indoor fallback.',
        },
      ],
      popularDecorationOptions: [
        {
          title: 'Intimate focal corner & candlelight dinner setup',
          description:
            'A compact floral, petal, and candlelight dinner setup for a home, terrace, or private dining setting in Bangalore.',
        },
        {
          title: 'Petal pathway',
          description: 'A clear route to the proposal spot with a camera-friendly ending.',
        },
        {
          title: 'Terrace frame',
          description: 'A lightweight, view-aware structure with safe weighted details.',
        },
        {
          title: 'Family reveal area',
          description: 'A separate styled zone for guests to join after the proposal.',
        },
      ],
      suitableVenues: [
        'Apartment homes',
        'Private terraces',
        'Restaurant private rooms',
        'Hotel dining areas',
        'Gardens with permission',
      ],
      optionalAddOns: [
        'Photographer coordination',
        'Custom message sign',
        'Petal pathway',
        'Family reveal styling',
        'LED candlelight',
      ],
      budgetConsiderations: {
        intro:
          'Proposal décor is quoted as a custom, timing-led scope—not a one-size-fits-all bundle—after we review the venue and your reveal plan.',
        points: [
          {
            title: 'Design footprint',
            description:
              'A focused proposal corner differs from a terrace treatment with a pathway and guest area.',
          },
          {
            title: 'Floral and lighting choices',
            description:
              'Fresh-flower coverage, custom signage and lighting layers determine material requirements.',
          },
          {
            title: 'Timing and venue logistics',
            description:
              'Standby time, permissions, weather contingency and discreet access shape crew planning.',
          },
        ],
      },
      bookingProcess: [
        {
          step: 'Share the secret brief',
          detail:
            'Send the date, venue type, arrival time, photographer plan and privacy preferences.',
        },
        {
          step: 'Check feasibility',
          detail: 'We review access, venue rules, weather exposure and the best camera angle.',
        },
        {
          step: 'Approve the tailored plan',
          detail: 'You receive the recommended scope, materials and quote.',
        },
        {
          step: 'Coordinate the reveal',
          detail: 'We confirm entry, setup timing, standby details and a discreet contact method.',
        },
      ],
      setupTimeline: [
        {
          step: 'Advance coordination',
          detail: 'Venue approval, design and arrival choreography are confirmed beforehand.',
        },
        {
          step: 'Pre-arrival setup',
          detail: 'The team completes and checks the focal area before the agreed arrival window.',
        },
        {
          step: 'Moment support',
          detail: 'Any agreed standby or rapid teardown follows the proposal schedule.',
        },
      ],
      themes: [
        {
          name: 'Classic red & candle',
          description: 'Timeless romance with controlled lighting.',
        },
        {
          name: 'White garden',
          description: 'Airy florals for daytime terraces.',
        },
        {
          name: 'Fairy-light night',
          description: 'Warm LEDs for after-dark rooftops.',
        },
        {
          name: 'Minimal modern',
          description: 'Few stems, strong typography board, clean lines.',
        },
      ],
      areasIntro:
        'Venue approvals and access vary; these are areas where we arrange proposal setups.',
      relatedHrefs: [
        '/services/engagement-decoration',
        '/services/anniversary-decoration',
        '/services/terrace-decoration',
        '/services/floral-decoration',
      ],
      ctaBody:
        'Share the proposal window, venue type, photographer plan and secrecy preferences for a timed response.',
      faqs: [
        {
          question: 'How do you keep a proposal setup secret?',
          answer:
            'We use the contact method and arrival plan you choose, keep communication discreet, and can coordinate with a trusted friend or venue manager. Do not rely on secrecy from venue staff without their approval.',
        },
        {
          question: 'Where does the photographer stand during the proposal?',
          answer:
            'We reserve an unobstructed viewing pocket before selecting the backdrop. Share the photographer’s requirements so they can capture the arrival, question and reaction without stepping into the scene.',
        },
        {
          question: 'Can you decorate a restaurant or café?',
          answer:
            'Yes, only after the venue confirms vendor access, décor limits and timing. A compact table or corner treatment is usually more likely to be approved than a large install.',
        },
        {
          question: 'What happens if our arrival is delayed?',
          answer:
            'We agree a standby window in advance and choose materials that can hold safely. Beyond that window, venue and weather conditions may limit how long the setup can remain untouched.',
        },
        {
          question: 'What can be done on a practical proposal budget?',
          answer:
            'A small focal corner with lighting and selected petals can create a private moment. We prioritise the proposal and photo angle instead of adding décor that guests will barely see.',
        },
      ],
    },

    'home-decoration': {
      slug: 'home-decoration',
      title: 'Home Decoration in Bangalore — From ₹3,000',
      description:
        'Home event decoration in Bangalore from ₹3,000. Living-room backdrops, terrace lighting and family celebration setups. 4.9★ (82 Google reviews). Free quote.',
      serviceType: 'Home decoration',
      ogImage: HERO_IMAGES.proposal,
      relatedHrefs: [
        '/services/terrace-decoration',
        '/services/room-decoration',
        '/services/floral-decoration',
        '/services/balloon-decoration',
      ],
      eyebrow: 'Home celebrations · Bangalore',
      headline: 'Home Event Decoration in Bangalore',
      subheadline:
        'Wall-safe living-room backdrops, balcony fairy lights, and compact setups built for Bangalore apartments and villas.',
      storyTitle: 'Home setups',
      storyParagraphs: [],
      highlights: [],
      gallery: [],
      trustSignals: ['From ₹3,000', '4.9★ · 82 Google reviews'],
      waPrefill:
        "Hi We Decor! I'm planning a celebration at home in Bangalore. Occasion: _____. Date: _____. Locality: _____.",
      compact: {
        whatWeSetUp: [
          {
            label: 'Compact backdrop frame',
            detail: '6×6 ft or 8×8 ft freestanding frame sized for 2BHK and 3BHK living rooms.',
          },
          {
            label: 'Fresh flowers or balloons',
            detail:
              'Organic balloon garlands from ₹3,000 or fresh rose and marigold florals from ₹5,000.',
          },
          {
            label: 'Warm fairy lighting',
            detail: 'Curtain lights and warm LED spots for bright indoor family photos.',
          },
          {
            label: 'Zero-mark floor bases',
            detail: 'Weighted metal bases with rubber pads so paint and tiles stay untouched.',
          },
          {
            label: 'Quick teardown',
            detail: 'Same-evening or next-day removal scheduled around your apartment rules.',
          },
        ],
        packages: [
          {
            name: 'Living-Room Balloon Backdrop',
            priceLabel: 'From ₹3,000',
            inclusions: [
              'Balloon arch or ring behind your sofa',
              'Warm fairy lights',
              'Cake-table styling',
              'Zero-drill freestanding setup',
            ],
          },
          {
            name: 'Fresh Floral Home Backdrop',
            priceLabel: 'From ₹5,000',
            inclusions: [
              '8×8 ft drape and fresh flower backdrop',
              'Side floral accents or brass urlis',
              'Warm focus lights',
              'Setup and teardown',
            ],
          },
          {
            name: 'Terrace or Multi-Zone Home Setup',
            priceLabel: 'Custom quote on WhatsApp',
            inclusions: [
              'Living-room backdrop plus entrance florals',
              'Weighted outdoor frames for terraces',
              'Additional seating and table styling',
              'Full crew setup and cleanup',
            ],
          },
        ],
        recentSetup: {
          areaAndDate: 'Bengaluru · August 2025',
          summary:
            'In August 2025, we framed a home doorway with yellow satin drapes and flower bunches, and set up yellow and white drapes with flower tie-backs inside.',
        },
        bookingSteps: [
          'Send a photo of your living room or terrace and your event date on WhatsApp.',
          'Pick a balloon or floral layout and confirm the fixed quote on WhatsApp.',
          'We arrive with freestanding frames, install in 90 minutes, and clear up as agreed.',
        ],
      },
      faqs: [
        {
          question: 'How much does home event decoration cost in Bangalore?',
          answer:
            'Balloon home setups start from ₹3,000, and fresh floral home backdrops start from ₹5,000 depending on frame size and flower volume.',
        },
        {
          question: 'Will you drill or stick tape on painted apartment walls?',
          answer:
            'No. We use weighted freestanding frames with protective floor pads so walls and paint stay completely untouched.',
        },
        {
          question: 'Can you bring frames up in a small apartment lift or staircase?',
          answer:
            'Yes. Our modular frames break down into compact sections that fit standard apartment lifts and narrow staircases.',
        },
        {
          question: 'Can I book same-day or next-day home decoration?',
          answer:
            'Often yes for balloon and compact floral setups. Message us on WhatsApp with your area and time slot to check availability.',
        },
      ],
    },
    'floral-decoration': {
      slug: 'floral-decoration',
      compact: {
        whatWeSetUp: [
          {
            label: 'Floral backdrop',
            detail: 'Flower header and side bunches over drapes, 8 ft to 16 ft.',
          },
          {
            label: 'Marigold strings',
            detail: 'Hanging marigold and jasmine strings for traditional setups.',
          },
          { label: 'Entrance arch', detail: 'Full floral arch over a door or gate.' },
          { label: 'Flower walls', detail: 'Dense white or mixed flower panels.' },
          { label: 'Fresh sourcing', detail: 'Flowers bought the same morning.' },
        ],
        packages: [
          {
            name: 'Floral Backdrop',
            priceLabel: 'From ₹5,000',
            inclusions: [
              '8×8 ft drape and flower backdrop',
              'Side flower bunches',
              'Setup and teardown',
            ],
          },
          {
            name: 'Stage or Entrance Florals',
            priceLabel: 'Custom quote on WhatsApp',
            inclusions: ['Full floral arch or stage', 'Flower strings', 'Entrance flowers'],
          },
        ],
        recentSetup: {
          areaAndDate: 'Bengaluru · May 2026',
          summary:
            'In May 2026, we built a wedding backdrop with a dense header of white and cream flowers above sheer white drapes, with matching flower bunches at the base.',
        },
        bookingSteps: [
          'Send the date, venue and the look you want on WhatsApp.',
          'Pick flowers and colours, and confirm the fixed quote on WhatsApp.',
          'We set up with fresh flowers on the day and clear up after.',
        ],
        galleryOrder: [
          'wedding/wedding-bengaluru-2026-05-24-2.webp',
          'haldi/haldi-bengaluru-2025-08-25-1.webp',
          'wedding-church/wedding-church-shanti-nagar-2025-12-14-2.webp',
          'engagement/engagement-domlur-2025-08-18-1.webp',
          'haldi/haldi-jayanagar-2025-11-30-1.webp',
        ],
      },
      title: 'Flower Decoration in Bangalore — From ₹5,000',
      description:
        'Fresh flower decoration in Bangalore from ₹5,000 — marigold, jasmine & rose backdrops for weddings, haldi, poojas & stages. 4.9★ (82 reviews).',
      serviceType: 'Floral decoration',
      ogImage: SERVICE_IMAGES.haldi,
      eyebrow: 'Fresh flowers · Bangalore',
      headline: 'Flower Decoration in Bangalore — Fresh Floral Backdrops',
      subheadline:
        'Fresh marigold, rose and jasmine backdrops, arches and strings for weddings, Haldi, poojas and stages, bought fresh on the event morning.',
      storyTitle: 'Choose flowers with the venue and weather in mind',
      storyParagraphs: [
        'Flowers behave differently in sun, traffic and air-conditioned halls. We start with the event time and venue conditions, then recommend varieties and placement that make sense for the duration rather than promising a one-size-fits-all design.',
        'For a controlled budget, concentrate fresh density where guests and cameras will look. For a premium floral statement, we document the species, coverage and support materials so you know what the quote is delivering.',
      ],
      highlights: [
        {
          title: 'Ceremony & stage florals',
          description: 'Mandap, nikah, and reception floral architecture with structural security.',
        },
        {
          title: 'Home uruli & foyer',
          description: 'Welcoming arrangements scaled for apartments and villas.',
        },
        {
          title: 'Garland craft',
          description: 'Entrance and sacred-space garlands for traditional functions.',
        },
        {
          title: 'Hybrid silk + fresh',
          description: 'Budget-smart mixes that still photograph as premium.',
        },
      ],
      gallery: [
        img('haldi', 0, 'Marigold-forward floral backdrop for a Bengaluru morning ceremony'),
        img('wedding', 0, 'Stage florals for wedding reception photography'),
        img('engagement', 1, 'Boutique floral frame for engagement portraits'),
      ],
      trustSignals: ['Fresh flower sourcing', 'Heat-aware designs', 'Species listed in quotes'],
      waPrefill:
        'Hi We Decor! I need fresh floral décor in Bangalore. Event: _____. Date: _____. Venue type: _____. Fresh-only or hybrid: _____.',
      whyChooseUsEyebrow: 'Why hosts book our florals',
      whyChoose: [
        {
          title: 'Transparent flower grades',
          text: 'Quotes explain what is premium fresh vs supportive silk so there are no day-of surprises.',
        },
        {
          title: 'Photography density',
          text: 'We thicken floral pockets where cameras point — not equally everywhere.',
        },
        {
          title: 'City logistics',
          text: 'Sourcing and transport plan for Bengaluru traffic so stems are not dying in vans.',
        },
      ],
      styles: [
        {
          title: 'Traditional marigold',
          description: 'Temple-to-home warmth for haldi and puja mornings.',
        },
        {
          title: 'Romantic rose wall',
          description: 'High-impact stages for evenings and proposals.',
        },
        {
          title: 'Tropical greens',
          description: 'Monstera-led modern looks for corporate and chic homes.',
        },
        {
          title: 'Minimal bud vases',
          description: 'Dining tables with breathing room between blooms.',
        },
      ],
      idealOccasions: [
        'Wedding & reception stages',
        'Haldi and mehndi florals',
        'Nikah botanical looks',
        'Home puja décor',
        'Corporate welcome desks',
      ],
      included: [
        'Floral concept board',
        'Species & colour plan',
        'Install with water sources where needed',
        'On-day refresh for long events (as quoted)',
        'Teardown of floral structures',
        'Allergen notes on request',
      ],
      howWeCustomize: [
        {
          title: 'Event conditions',
          description:
            'We assess event hours, heat, shade, air-conditioning and transport before recommending varieties.',
        },
        {
          title: 'Venue and structure',
          description:
            'Home foyers, stages, mandaps and dining tables each need different mechanics and floral coverage.',
        },
        {
          title: 'Style and palette',
          description:
            'Traditional marigold, romantic roses, tropical greens or minimal arrangements follow your visual references.',
        },
        {
          title: 'Camera and guest zones',
          description:
            'We place fuller floral moments where guests gather and photographs are made.',
        },
        {
          title: 'Fresh or hybrid approach',
          description:
            'Species, greenery and supportive silk are chosen transparently for the look and event duration.',
        },
      ],
      popularDecorationOptions: [
        {
          title: 'Floral stage frame',
          description: 'A structured, photo-facing arrangement for ceremonies and receptions.',
        },
        {
          title: 'Home foyer and uruli',
          description: 'Welcoming floral details scaled for apartments and villas.',
        },
        {
          title: 'Garlands and sacred-space styling',
          description: 'Traditional arrangements for rituals and entrances.',
        },
        {
          title: 'Dining-table florals',
          description: 'Low arrangements or bud vases that retain conversation space.',
        },
      ],
      suitableVenues: [
        'Marriage halls',
        'Hotel banquet rooms',
        'Apartment homes',
        'Villas',
        'Covered outdoor venues',
      ],
      optionalAddOns: [
        'Entrance garlands',
        'Table florals',
        'Stage lighting coordination',
        'On-day floral refresh',
        'Allergen-aware selections',
      ],
      budgetConsiderations: {
        intro:
          'Floral decoration is quoted as a custom design, not one-size-fits-all bundles, with species and coverage matched to your venue and event conditions.',
        points: [
          {
            title: 'Coverage and scale',
            description:
              'A concentrated photo-facing floral area requires a different scope from full stage or multi-zone coverage.',
          },
          {
            title: 'Species and freshness',
            description:
              'Flower varieties, seasonal availability, fresh density and hybrid choices drive the material plan.',
          },
          {
            title: 'Handling and installation',
            description:
              'Hydration, transport, structural mechanics and refresh requirements affect labour and timing.',
          },
        ],
      },
      bookingProcess: [
        {
          step: 'Share event details',
          detail:
            'Send the date, venue photos, event hours, preferred palette and fresh-only or hybrid preference.',
        },
        {
          step: 'Review conditions',
          detail:
            'We assess venue access, weather exposure, photography needs and floral suitability.',
        },
        {
          step: 'Confirm species and scope',
          detail: 'The tailored quote documents selected flowers, coverage and support materials.',
        },
        {
          step: 'Lock logistics',
          detail: 'We align sourcing, delivery and setup with venue access.',
        },
      ],
      setupTimeline: [
        {
          step: 'Before the event',
          detail:
            'Species, substitutions and venue logistics are confirmed after the design review.',
        },
        {
          step: 'Fresh delivery and install',
          detail: 'Florals are transported, hydrated and installed within the event-day window.',
        },
        {
          step: 'Event close',
          detail: 'Any agreed refresh or teardown is completed around the event schedule.',
        },
      ],
      themes: [
        {
          name: 'Sunshine marigold',
          description: 'Yellow-orange traditional energy for morning rituals.',
        },
        {
          name: 'Blush orchard',
          description: 'Pink roses and soft fillers for romantic evenings.',
        },
        {
          name: 'White sacred',
          description: 'Jasmine-tuberose notes for intimate spiritual settings.',
        },
        {
          name: 'Forest luxe',
          description: 'Deep greens with selective white blooms.',
        },
      ],
      areasIntro: 'Flower delivery timing is coordinated for venues in these service areas.',
      relatedHrefs: [
        '/services/haldi-decoration',
        '/services/wedding-setup',
        '/services/nikah-decoration',
        '/services/car-decoration',
      ],
      ctaBody:
        'Share the event type, venue photos, event hours and whether you prefer fresh-only flowers for a species-led quote.',
      faqs: [
        {
          question: 'Which flowers hold up best for an outdoor Bangalore event?',
          answer:
            'The right choice depends on heat, shade and duration. We recommend hardy stems and hydration methods after reviewing the event timing, rather than promising every flower will perform the same way.',
        },
        {
          question: 'Can I request fresh-only flowers?',
          answer:
            'Yes. The quote will identify fresh materials and any supporting mechanics. If a hybrid option is more practical for a specific area, we explain it before you decide.',
        },
        {
          question: 'Why do floral quotes change by season?',
          answer:
            'Flower availability and market rates vary, especially around festivals and wedding dates. We confirm the species plan and discuss substitutions if the preferred bloom is unavailable.',
        },
        {
          question: 'How can we get a floral look on a controlled budget?',
          answer:
            'Concentrate fresh flowers on the stage, entry or dining focal point and use greenery or simpler arrangements elsewhere. This keeps the photograph-facing areas full without pretending every zone needs the same density.',
        },
        {
          question: 'What makes a premium floral installation?',
          answer:
            'Premium plans use larger floral coverage, more specialised stems and more on-site finishing. The exact species and density are documented so the final look is transparent.',
        },
      ],
    },

    'terrace-decoration': {
      slug: 'terrace-decoration',
      compact: {
        whatWeSetUp: [
          {
            label: 'Weighted backdrop frame',
            detail: 'Stands with weights so backdrops hold in the wind.',
          },
          { label: 'Fairy-light canopy', detail: 'String lights across the terrace.' },
          { label: 'Tent or cabana', detail: 'Drape tent for proposals or small dinners.' },
          { label: 'Low seating', detail: 'Cushions, rugs and low tables.' },
          { label: 'Petal paths and candles', detail: 'For proposals and romantic dinners.' },
        ],
        packages: [
          {
            name: 'Terrace Backdrop',
            priceLabel: 'From ₹5,000',
            inclusions: ['Weighted backdrop frame', 'Fairy lights', 'Setup and teardown'],
          },
          {
            name: 'Rooftop Party or Proposal',
            priceLabel: 'Custom quote on WhatsApp',
            inclusions: ['Tent or heart arch', 'Light canopy', 'Low seating', 'Candles and petals'],
          },
        ],
        recentSetup: {
          areaAndDate: 'Bengaluru · February 2023',
          summary:
            'In February 2023, we set up a rooftop with a white drape tent, "Marry Me" light letters and a rose-petal path lined with candles.',
        },
        bookingSteps: [
          'Send the date, area and a photo of the terrace on WhatsApp.',
          'Pick the setup and confirm the fixed quote on WhatsApp.',
          'We set up before sunset and clear up after.',
        ],
        galleryOrder: [
          'proposal/proposal-ashok-nagar-2026-04-10-2.webp',
          '/work/proposal/candlelight-rooftop-proposal-setup-bangalore.webp',
          'proposal/proposal-ashok-nagar-2026-04-10-3.webp',
          '/work/proposal/romantic-terrace-proposal-cabana-bangalore.webp',
        ],
      },
      title: 'Terrace & Rooftop Decoration in Bangalore — From ₹5,000',
      description:
        'Terrace and rooftop decoration in Bangalore from ₹5,000 — fairy-lit canopies, haldi setups, birthday parties & romantic proposals. 4.9★ rated.',
      serviceType: 'Terrace decoration',
      ogImage: SERVICE_IMAGES.corporate,
      eyebrow: 'Rooftop hosting · Bangalore',
      headline: 'Terrace & Rooftop Party Decoration in Bangalore',
      subheadline:
        'Weighted backdrop frames, fairy-light canopies, tents and low seating for terrace parties, proposals and rooftop functions.',
      storyTitle: 'Outdoor atmosphere begins with safety checks',
      storyParagraphs: [
        'Before selecting lights or drapes, we review railings, open edges, wind exposure, socket locations and the available indoor fallback. Those details decide whether a canopy, low tables or a compact focal zone is appropriate.',
        'A value-led terrace dinner can focus on one dressed table and lighting. Premium plans can add a lounge, photo zone and layered seating—but only where the space and weather plan support them.',
      ],
      highlights: [
        {
          title: 'Weighted & wind-aware builds',
          description: 'Bases and ties designed so décor does not migrate mid-dinner.',
        },
        {
          title: 'String-light canopies',
          description: 'Warm overhead light that photographs well against the skyline.',
        },
        {
          title: 'Lounge seating zones',
          description: 'Floor seating or sofa clusters with clear rail safety margins.',
        },
        {
          title: 'Rain contingency',
          description: 'Quick-shift plans for drapes and tables when drizzle starts.',
        },
      ],
      gallery: [
        img('corporate event', 1, 'Evening terrace ambience with structured lighting'),
        img('engagement', 2, 'Rooftop-ready romantic frame for proposals or dinners'),
        img('birthday', 4, 'Terrace party accents with secured balloon elements'),
      ],
      trustSignals: ['Wind-safe methods', 'Rain plan included', 'Society liaison friendly'],
      waPrefill:
        'Hi We Decor! I need terrace décor in Bangalore. Date: _____. Occasion: _____. Terrace photos: _____. Indoor backup available: _____.',
      whyChooseUsEyebrow: 'Why terrace hosts call us',
      whyChoose: [
        {
          title: 'Safety margins',
          text: 'We respect railings, load limits, and walkways — décor never traps guests against edges.',
        },
        {
          title: 'Power realism',
          text: 'We check available sockets and avoid overloading terrace points popular in apartments.',
        },
        {
          title: 'Weather honesty',
          text: 'If the forecast is poor, we say so and propose the smarter indoor hybrid.',
        },
      ],
      styles: [
        {
          title: 'Boutique dining canopy',
          description: 'Overhead lights with a compact dining set for 8–12.',
        },
        {
          title: 'Lounge mehndi terrace',
          description: 'Floor seating, low florals, and soft drapes.',
        },
        {
          title: 'Proposal skyline',
          description: 'Minimal arch facing the view with hidden photographer pocket.',
        },
        {
          title: 'Festival open-air',
          description: 'Rangoli edges and diya-safe LED clusters.',
        },
      ],
      idealOccasions: [
        'Terrace birthdays',
        'Proposal evenings',
        'Intimate dinners',
        'Mehndi / sangeet previews',
        'Small festive gatherings',
      ],
      included: [
        'Terrace photo/measurement review',
        'Weighted décor plan',
        'Lighting install',
        'Seating zone guidance',
        'Weather contingency note',
        'Teardown same night',
      ],
      howWeCustomize: [
        {
          title: 'Safety and site checks',
          description:
            'Railings, open edges, wind exposure, sockets and drainage are reviewed before selecting any structure.',
        },
        {
          title: 'Weather contingency',
          description:
            'We plan an indoor fallback or a simpler weather-resilient layout when conditions call for it.',
        },
        {
          title: 'Hosting format',
          description:
            'A dinner for a few, proposal, birthday or festive gathering each needs different guest movement and seating.',
        },
        {
          title: 'Terrace measurements',
          description:
            'The usable footprint determines whether to focus on dining, a photo area, a lounge or a combination.',
        },
        {
          title: 'Outdoor materials',
          description:
            'Weighted bases, low-profile décor, lighting and textiles are chosen for conditions and setup time.',
        },
      ],
      popularDecorationOptions: [
        {
          title: 'Styled dining zone',
          description: 'A dressed table with safe lighting for an intimate meal.',
        },
        {
          title: 'Skyline photo frame',
          description: 'A compact, weighted focal area that preserves views and walkways.',
        },
        {
          title: 'Low lounge corner',
          description: 'Floor or sofa seating with clear railing margins.',
        },
        {
          title: 'Festive light trail',
          description: 'LED and floral details suited to an open-air gathering.',
        },
      ],
      suitableVenues: [
        'Apartment terraces',
        'Villa rooftops',
        'Clubhouse terraces',
        'Hotel rooftops with approval',
        'Covered patios',
      ],
      optionalAddOns: [
        'Weather-backup styling',
        'Lounge seating coordination',
        'Dining-table accents',
        'Photo-frame styling',
        'LED lighting',
      ],
      budgetConsiderations: {
        intro:
          'Terrace décor is custom-quoted, not sold as one-size-fits-all bundles, because the layout, safety requirements and weather plan vary by site.',
        points: [
          {
            title: 'Usable terrace zones',
            description:
              'A single dining area has a different scope from combining lounge, photo and entrance moments.',
          },
          {
            title: 'Outdoor-ready materials',
            description:
              'Weighted bases, weather-suitable lighting, textiles and florals shape material requirements.',
          },
          {
            title: 'Access and crew time',
            description:
              'Stair or lift transport, rooftop setup windows and safe teardown affect labour planning.',
          },
        ],
      },
      bookingProcess: [
        {
          step: 'Share terrace views',
          detail:
            'Send wide photos, the occasion, guest plan, date, railing details and available power points.',
        },
        {
          step: 'Assess the site',
          detail: 'We review safety, wind, weather backup, access and the usable guest footprint.',
        },
        {
          step: 'Choose the scope',
          detail: 'We recommend a tailored layout and material plan with a custom quote.',
        },
        {
          step: 'Confirm permissions',
          detail: 'Society or venue entry, sound limits, setup and teardown windows are locked.',
        },
      ],
      setupTimeline: [
        {
          step: 'Pre-event review',
          detail: 'The weather plan, venue permissions and design are reconfirmed before setup.',
        },
        {
          step: 'Safe installation',
          detail:
            'The team secures the décor and tests lighting within the approved access window.',
        },
        {
          step: 'Post-event teardown',
          detail: 'Materials are removed at the agreed time while respecting building rules.',
        },
      ],
      themes: [
        {
          name: 'Skyline warm',
          description: 'Amber lights and neutral textiles for urban views.',
        },
        {
          name: 'Garden night',
          description: 'Greenery corners with soft whites.',
        },
        {
          name: 'Festive terrace',
          description: 'Marigold accents with LED diyas.',
        },
        {
          name: 'Monochrome modern',
          description: 'Black-white-gold for adult parties.',
        },
      ],
      areasIntro: 'Terrace layouts are reviewed individually in these common service areas.',
      relatedHrefs: [
        '/services/proposal-decoration',
        '/services/home-decoration',
        '/services/engagement-decoration',
        '/services/birthday-decoration',
      ],
      ctaBody:
        'Send wide terrace photos, railing and power-point views, date and guest plan for a weather-aware proposal.',
      faqs: [
        {
          question: 'Is our terrace safe for decoration?',
          answer:
            'We assess photos for railing clearance, walkways, power access and exposed edges. We will recommend a smaller layout or decline elements that cannot be secured responsibly.',
        },
        {
          question: 'What happens if rain is forecast?',
          answer:
            'We plan a protected backup zone or an indoor shift for the key photo and dining elements. Outdoor décor is not a guarantee against heavy rain, so the contingency is agreed before setup.',
        },
        {
          question: 'How do you handle wind on high-rise terraces?',
          answer:
            'We use weighted, low-profile pieces and avoid tall balloon towers or loose drapes in exposed conditions. Wind can change quickly, so a simpler design is often the safer premium choice.',
        },
        {
          question: 'Can we have a terrace dinner on a limited budget?',
          answer:
            'Lights and one styled table create a useful dining atmosphere without building a full canopy. We focus spending on the zone guests will actually occupy.',
        },
        {
          question: 'What is included in a premium terrace plan?',
          answer:
            'Premium plans can include a defined dining area, lounge corner, photo frame and coordinated lighting. Final scope depends on measurements, building permissions and weather backup.',
        },
      ],
    },

    'car-decoration': {
      slug: 'car-decoration',
      compact: {
        whatWeSetUp: [
          { label: 'Bonnet bouquet', detail: 'Fresh roses decorated using paint-safe tape.' },
          { label: 'Satin ribbons', detail: 'Ribbons drawn across the bonnet from the mirrors.' },
          { label: 'Door handle bows', detail: 'Small bows or flowers on each handle.' },
          { label: 'Rear flowers', detail: 'Flowers on the boot or rear window.' },
          { label: 'Doorstep styling', detail: 'We come to your home or venue.' },
        ],
        packages: [
          {
            name: 'Classic Car Flowers',
            priceLabel: 'From ₹2,500',
            inclusions: ['Bonnet rose bouquet', 'Satin ribbons', 'Door bows'],
          },
          {
            name: 'Full Floral Car',
            priceLabel: 'Custom quote on WhatsApp',
            inclusions: ['Bonnet and roof flowers', 'Rear flowers', 'Ribbons and bows'],
          },
        ],
        recentSetup: {
          areaAndDate: 'Bengaluru · February 2026',
          summary:
            'In February 2026, we decorated a white car with a fresh red rose bouquet on the bonnet and red satin ribbons drawn across from the mirrors.',
        },
        bookingSteps: [
          'Send the date, pickup address and car model on WhatsApp.',
          'Pick the design and confirm the fixed quote on WhatsApp.',
          'We decorate the car at your doorstep before departure.',
        ],
        galleryOrder: ['/work/car/wedding-car-floral-decoration-bangalore.webp'],
      },
      title: 'Wedding Car Decoration in Bangalore — From ₹2,500',
      description:
        'Wedding car decoration in Bangalore from ₹2,500. Decorated using paint-safe tape with fresh rose bonnets, handle ribbons and vidai car styling across Bengaluru. 4.9★ (82 Google reviews).',
      serviceType: 'Car decoration',
      ogImage: '/work/car/wedding-car-floral-decoration-bangalore.webp',
      eyebrow: 'Wedding car styling · Bangalore',
      headline: 'Wedding Car Decoration in Bangalore — Floral & Ribbon Styling',
      subheadline:
        'Fresh rose bonnet bouquets, satin ribbons and door bows, decorated using paint-safe tape and styled at your doorstep.',
      storyTitle: 'Secure the details before the drive begins',
      storyParagraphs: [
        'A wedding car has to travel, not just pose for a photo. We consider hood shape, sensors, lights, number plates and the route before placing flowers and ribbons using paint-safe tape.',
        'A simple ribbon-and-board set is a practical value option. Premium fresh florals or a coordinated multi-car look need more time and vehicle-specific planning, especially when a rental company has restrictions.',
      ],
      highlights: [
        {
          title: 'Decorated using paint-safe tape',
          description: 'No harsh adhesives — clips, ribbons, and floral foams placed thoughtfully.',
        },
        {
          title: 'Just-married kits',
          description: 'Classic boards, ribbon tails, and floral hood accents.',
        },
        {
          title: 'Multi-car coordination',
          description: 'Bride, groom, and family cars styled as a set when needed.',
        },
        {
          title: 'Venue-gate timing',
          description: 'We finish close to departure so heat does not cook the blooms.',
        },
      ],
      gallery: [
        {
          src: '/work/car/wedding-car-floral-decoration-bangalore.webp',
          caption: 'Fresh red rose bouquet and satin ribbon bridal car hood styling, Bangalore',
        },
        img('wedding', 0, 'Fresh floral arrangements styled for wedding vehicle departures'),
        img('engagement', 1, 'Soft pastel and rose floral accents for vidai car styling'),
      ],
      trustSignals: [
        'Decorated using paint-safe tape',
        'Driver coordination',
        'On-time departure focus',
      ],
      waPrefill:
        'Hi We Decor! I need wedding car styling in Bangalore. Car model: _____. Date: _____. Pickup: _____. Departure time: _____.',
      whyChooseUsEyebrow: 'Why wedding families book us',
      whyChoose: [
        {
          title: 'Vehicle respect',
          text: 'Rental and family cars alike — we protect paint, sensors, and number plates.',
        },
        {
          title: 'Traffic-proof securing',
          text: 'Urban speeds and potholes are assumed; décor is fixed accordingly.',
        },
        {
          title: 'Synced with the baraat',
          text: 'We take cue times from your planner or family so the car is never the delay.',
        },
      ],
      styles: [
        {
          title: 'Classic just-married',
          description: 'Ribbon, board, and mirrored florals for sedans.',
        },
        {
          title: 'Marigold baraat',
          description: 'Traditional yellow-orange fullness for morning processions.',
        },
        {
          title: 'White rose exit',
          description: 'Soft whites for elegant vidai photographs.',
        },
        {
          title: 'SUV / Innova polish',
          description: 'Proportions adjusted for taller vehicles popular in Bangalore.',
        },
      ],
      idealOccasions: [
        'Wedding vidai cars',
        'Reception arrivals',
        'Baraat vehicles',
        'Engagement day cars',
        'Anniversary surprise cars',
      ],
      included: [
        'Car type assessment',
        'Floral / ribbon scope as quoted',
        'On-location install at pickup point',
        'Decorated using paint-safe tape',
        'Last-look check before departure',
        'Optional matching for second car',
      ],
      howWeCustomize: [
        {
          title: 'Vehicle assessment',
          description:
            'The car model, hood shape, sensors, lights, grille and number plate guide safe placement.',
        },
        {
          title: 'Journey and timing',
          description:
            'Pickup point, departure time, route and fresh-flower exposure inform the installation plan.',
        },
        {
          title: 'Wedding style match',
          description:
            'Florals and ribbons can complement your stage palette, invitation or ceremony colours.',
        },
        {
          title: 'Single or multiple cars',
          description:
            'We tailor the scope for the lead vehicle alone or coordinated family and wedding cars.',
        },
        {
          title: 'Paint-safe tape & ribbons',
          description:
            'Ribbons, clips and floral mechanics are chosen to respect the vehicle finish and rental restrictions.',
        },
      ],
      popularDecorationOptions: [
        {
          title: 'Ribbon and just-married detail',
          description: 'A restrained celebratory finish that keeps driving visibility clear.',
        },
        {
          title: 'Floral hood accents',
          description:
            'Fresh or hybrid florals placed around the vehicle’s features using paint-safe tape.',
        },
        {
          title: 'Vidai exit styling',
          description: 'Soft florals and ribbons designed for departure photographs.',
        },
        {
          title: 'Coordinated vehicle styling',
          description: 'Related details for the couple’s and family vehicles.',
        },
      ],
      suitableVenues: [
        'Home pickup points',
        'Marriage halls',
        'Hotel driveways',
        'Wedding venues',
        'Rental-car handover locations',
      ],
      optionalAddOns: [
        'Just-married board',
        'Matching second-car styling',
        'Fresh floral upgrades',
        'Ribbon colour matching',
        'Stage-palette coordination',
      ],
      budgetConsiderations: {
        intro:
          'Car decoration is quoted as a custom, vehicle-specific scope—not a one-size-fits-all bundle—after we review the car, route and timing.',
        points: [
          {
            title: 'Vehicle count and coverage',
            description:
              'A single-car detail differs from coordinated treatment for several wedding vehicles.',
          },
          {
            title: 'Floral and ribbon choices',
            description:
              'Fresh-flower density, selected varieties, ribbons and signs determine the material plan.',
          },
          {
            title: 'On-location timing',
            description:
              'Pickup access, departure deadlines, vehicle checks and secure fitting affect crew time.',
          },
        ],
      },
      bookingProcess: [
        {
          step: 'Share car details',
          detail: 'Send the model, pickup address, date, departure time and rental restrictions.',
        },
        {
          step: 'Review safe placement',
          detail: 'We check the vehicle shape, sensors, visibility and wedding colour references.',
        },
        {
          step: 'Confirm the custom scope',
          detail:
            'You receive a tailored quote for the agreed styling and optional second-car details.',
        },
        {
          step: 'Coordinate departure',
          detail: 'We confirm driver contact, access and the final installation window.',
        },
      ],
      setupTimeline: [
        {
          step: 'Before the wedding day',
          detail:
            'Vehicle details, rental approval and styling direction are confirmed in advance.',
        },
        {
          step: 'Near-departure install',
          detail: 'The team fits and safety-checks the décor close to the planned departure.',
        },
        {
          step: 'Final handover',
          detail:
            'We confirm lights, plates, sensors and driving visibility remain clear before the car leaves.',
        },
      ],
      themes: [
        {
          name: 'Red-rose romance',
          description: 'Bold florals for evening exits.',
        },
        {
          name: 'Marigold traditional',
          description: 'Daytime baraat energy.',
        },
        {
          name: 'Ivory minimal',
          description: 'Quiet elegance for luxury cars.',
        },
        {
          name: 'Pastel engagement',
          description: 'Soft tones for daytime ring ceremonies.',
        },
      ],
      areasIntro: 'We coordinate pickup-point car styling in these service areas.',
      relatedHrefs: [
        '/services/wedding-setup',
        '/services/floral-decoration',
        '/services/wedding-setup',
        '/services/engagement-decoration',
      ],
      ctaBody:
        'Send the car model, pickup address, departure time and any rental restrictions for a custom plan.',
      faqs: [
        {
          question: 'Will the car decoration damage paint or sensors?',
          answer:
            'Cars are decorated using paint-safe tape and satin ribbons, keeping decorations clear of lights, sensors and number plates. Tell us if the vehicle is rented or has any restrictions before we begin.',
        },
        {
          question: 'How close to departure should the car be decorated?',
          answer:
            'We aim to finish near the planned departure so fresh flowers and ribbons look their best for the drive. Share the driver’s arrival time and allow a practical buffer.',
        },
        {
          question: 'Can you decorate an SUV or luxury rental car?',
          answer:
            'Yes, after confirming the model and rental-company rules. Larger hoods and grilles need a different proportion and some fleets prohibit particular fixtures.',
        },
        {
          question: 'What is a budget-friendly wedding car option?',
          answer:
            'A ribbon and board set with a restrained floral detail gives the car a celebratory finish while keeping the vehicle easy to drive and photograph.',
        },
        {
          question: 'What does a premium car décor setup usually add?',
          answer:
            'Premium options can include fuller fresh-floral coverage and coordinated styling for multiple vehicles. We confirm safe placement and materials for each vehicle separately.',
        },
      ],
    },

    'naming-ceremony-decoration': {
      slug: 'naming-ceremony-decoration',
      title: 'Naming Ceremony Decoration Bangalore — Cradle Decor ₹5,000',
      description:
        'Naming ceremony (Namakarana) decoration in Bangalore from ₹5,000. Floral cradle decor, traditional backdrops & home setups. 4.9★ (82 Google reviews).',
      serviceType: 'Naming ceremony decoration',
      ogImage: HERO_IMAGES.haldi,
      relatedHrefs: [
        '/services/baby-shower-decoration',
        '/services/floral-decoration',
        '/services/housewarming-decoration',
        '/services/flower-garlands-bouquets',
      ],
      eyebrow: 'Namakarana & cradle ceremony · Bangalore',
      headline: 'Naming Ceremony Decoration in Bangalore',
      subheadline:
        'Fresh marigold and jasmine cradle styling, traditional backdrops, and home or hall setups for Namakarana.',
      storyTitle: 'Naming ceremony setups',
      storyParagraphs: [],
      highlights: [],
      gallery: [],
      trustSignals: ['From ₹5,000', '4.9★ · 82 Google reviews'],
      waPrefill:
        "Hi We Decor! I'm planning a Naming Ceremony (Namakarana) in Bangalore. Date: _____. Locality: _____.",
      compact: {
        whatWeSetUp: [
          {
            label: 'Floral cradle styling',
            detail:
              'Fresh jasmine, rose, and marigold garlands wrapped safely around your wooden or brass cradle.',
          },
          {
            label: 'Namakarana backdrop',
            detail: '8×8 ft to 12×8 ft traditional banana-leaf, lotus, or drape backdrop.',
          },
          {
            label: 'Baby name board',
            detail:
              'Custom printed or acrylic name sign displayed cleanly on the backdrop or easel.',
          },
          {
            label: 'Parents and elder seating',
            detail: 'Cushioned sofa or traditional seating positioned beside the cradle.',
          },
          {
            label: 'Doorway mango-leaf toran',
            detail: 'Fresh mango leaves and marigold strings at the home or hall entrance.',
          },
        ],
        packages: [
          {
            name: 'Home Cradle & Backdrop',
            priceLabel: 'From ₹5,000',
            inclusions: [
              'Floral cradle garland styling',
              '6×6 ft or 8×8 ft marigold and jasmine backdrop',
              'Zero-mark freestanding frame',
              'Early-morning setup before muhurtham',
            ],
          },
          {
            name: 'Apartment Clubhouse Namakarana',
            priceLabel: 'Custom quote on WhatsApp',
            inclusions: [
              '10×8 ft floral and drape stage backdrop',
              'Cradle florals and baby name easel',
              'Parents sofa framing',
              'Doorway floral toran and cleanup',
            ],
          },
          {
            name: 'Mantapa or Hall Naming Stage',
            priceLabel: 'Custom quote on WhatsApp',
            inclusions: [
              '12×8 ft+ traditional floral stage',
              'Full cradle canopy and brass stands',
              'Hall entrance arch and walkway florals',
              'Early-morning crew load-in and strike',
            ],
          },
        ],
        recentSetup: {
          areaAndDate: 'HSR Layout · July 2025',
          summary:
            'In July 2025, we styled a naming ceremony backdrop in HSR Layout with fresh marigold and floral cradle accents for an indoor family function.',
        },
        bookingSteps: [
          'Send your Namakarana date, muhurtham time, and cradle or room photo on WhatsApp.',
          'Choose your floral style and confirm the fixed quote on WhatsApp.',
          'Our crew arrives early in the morning so everything is ready before rituals start.',
        ],
      },
      faqs: [
        {
          question: 'How much does naming ceremony decoration cost in Bangalore?',
          answer:
            'Home Namakarana and cradle setups start from ₹5,000. Clubhouse and mantapa stages with custom name boards and entrance arches cost more depending on size.',
        },
        {
          question: 'Do you bring the cradle or decorate our family cradle?',
          answer:
            'We decorate your family wooden, cane, or brass cradle with baby-safe fresh flowers and soft ribbons. Tell us the cradle size when you message.',
        },
        {
          question: 'Can you finish setup before an early-morning muhurtham?',
          answer:
            'Yes. We schedule early-morning arrival so the cradle and backdrop are ready before the puja begins.',
        },
        {
          question: 'Are fresh flowers safe around a newborn?',
          answer:
            'We keep heavy floral garlands on the outer frame and use soft, thorn-free petals and jasmine strings away from the baby.',
        },
      ],
    },
    'reception-decoration': {
      slug: 'reception-decoration',
      compact: {
        whatWeSetUp: [
          { label: 'Couple stage', detail: 'Floral frame with drapes, 12 ft to 24 ft wide.' },
          { label: 'Couple sofa', detail: 'Carved or tufted sofa under the main frame.' },
          {
            label: 'Chandeliers and lighting',
            detail: 'Hanging chandeliers and warm stage lights.',
          },
          { label: 'Stage-front flowers', detail: 'Flower clusters along the stage edge.' },
          { label: 'Entrance arch', detail: 'Floral arch at the hall entry.' },
        ],
        packages: [
          {
            name: 'Reception Backdrop',
            priceLabel: 'From ₹5,000',
            inclusions: [
              '8×8 ft floral and drape backdrop',
              'Couple seating',
              'Warm lighting',
              'Setup and teardown',
            ],
          },
          {
            name: 'Banquet Reception Stage',
            priceLabel: 'Custom quote on WhatsApp',
            inclusions: ['16 ft floral stage', 'Couple sofa', 'Chandeliers', 'Entrance arch'],
          },
        ],
        recentSetup: {
          areaAndDate: 'RT Nagar · January 2026',
          summary:
            'In January 2026, we built a reception stage in RT Nagar with pink and white drapes, a rose-covered frame on both sides and a carved gold-and-cream couple sofa.',
        },
        bookingSteps: [
          'Send the date, hall name and stage size on WhatsApp.',
          'Pick the design and confirm the fixed quote on WhatsApp.',
          'Our crew sets up 3 to 4 hours before the reception and clears up after.',
        ],
        galleryOrder: [
          'wedding/wedding-rt-nagar-2026-01-24-1.webp',
          'reception/reception-bengaluru-2025-09-26-4.webp',
          'reception/reception-bengaluru-2026-03-01-4.webp',
          'reception/reception-nagarbhavi-2025-10-02-2.webp',
          'reception/reception-bengaluru-2025-09-26-2.webp',
          'reception/reception-bengaluru-2026-03-01-2.webp',
          'reception/reception-nagarbhavi-2025-10-02-3.webp',
        ],
      },
      title: 'Reception Stage Decoration in Bangalore — From ₹5,000',
      description:
        'Wedding reception stage decoration in Bangalore from ₹5,000. Couple stages, floral frames, chandeliers and entrance arches. 4.9★ (82 Google reviews).',
      serviceType: 'Wedding reception decoration',
      ogImage: SERVICE_IMAGES.engagement,
      eyebrow: 'Wedding reception · Bangalore',
      headline: 'Reception Stage Decoration in Bangalore',
      subheadline:
        'Couple stages, floral frames, chandeliers and entrance arches for banquet halls and hotels across Bengaluru.',
      storyTitle: 'Built for evening lighting, guest queues, and couple portraits',
      storyParagraphs: [
        'Unlike a morning muhurtham mandap, an evening wedding reception stage lives under chandelier illumination and DSLR camera flashes for four to five hours straight. We engineer backdrop width, matte drapery, floral height, and warm 3200K lighting so couple skin tones and attire stay rich without harsh white glare.',
        'Across Bangalore choultries, Palace Grounds pavilions, and hotel banquets in Malleshwaram, Jayanagar, JP Nagar, Hebbal, and Whitefield, we coordinate load-in slots with venue managers and scale stages smoothly from 12ft intimate frames to grand 24ft+ banquet facades.',
        'If your reception follows a morning wedding in the same hall, our crew executes rapid 2–3 hour stage turnovers—swapping traditional mandap columns for evening crystal chandeliers, fresh rose arches, and coordinated couple loveseats before guests return.',
      ],
      highlights: [
        {
          title: 'Wide-frame couple stages',
          description:
            'Proportioned 12ft to 24ft backdrops with lush rose, hydrangea, and orchid focal pockets.',
        },
        {
          title: 'Evening lighting & chandeliers',
          description:
            'Warm fairy curtains, crystal drops, and stage uplights balanced for DSLR & flash photography.',
        },
        {
          title: 'Entrance arch & photo walkway',
          description:
            'Coordinated hall entry arches, welcome signage, and candlelit aisle stands.',
        },
        {
          title: 'Banquet & choultry experience',
          description:
            'Smooth coordination with Bangalore convention halls, hotels, and clubhouses on load-in slots.',
        },
      ],
      gallery: [
        img('reception', 0, 'Evening wedding reception floral stage setup in Bangalore'),
        img(
          'reception',
          1,
          'Grand couple seating backdrop with warm lighting in Malleshwaram, Bangalore'
        ),
        img('reception', 2, 'Banquet reception stage and floral arch in Nagarbhavi, Bangalore'),
      ],
      trustSignals: [
        'Free hall site visit',
        'Photogenic evening lighting',
        '4.9★ · 82 Google reviews',
      ],
      waPrefill:
        'Hi We Decor! I need Wedding Reception stage decoration in Bangalore. Date: _____. Venue/Hall: _____. Guest count: _____.',
      whyChooseUsEyebrow: 'Why Bangalore couples book us for receptions',
      whyChoose: [
        {
          title: 'Zero glare, rich depth',
          text: 'We place florals and matte drapes around warm lighting so photographs never wash out.',
        },
        {
          title: 'Reliable venue load-in',
          text: 'Our crew coordinates directly with choultry and hotel managers so the stage is ready ahead of arrival.',
        },
        {
          title: 'Custom couple seating',
          text: 'Sofas, loveseats, and side floral pedestals matched to your reception outfits.',
        },
      ],
      styles: [
        {
          title: 'Ivory & gold chandelier stage',
          description: 'Classic warm cream drapes, white roses, and suspended crystal accents.',
        },
        {
          title: 'Crimson & champagne floral wall',
          description: 'Rich evening palette suited for grand Indian wedding receptions.',
        },
        {
          title: 'Botanical glasshouse frame',
          description:
            'Architectural arches with eucalyptus, white orchids, and warm Edison bulbs.',
        },
        {
          title: 'Intimate terrace reception',
          description: 'Fairy-lit canopy with floral couple backdrop for 50–120 guests.',
        },
      ],
      idealOccasions: [
        'Evening wedding reception stages',
        'Walima & Valima banquet receptions',
        'Post-wedding family dinner parties',
        'Intimate terrace & lawn receptions',
      ],
      included: [
        'Main reception stage frame & draping',
        'Fresh or premium mixed floral arrangements',
        'Warm stage lighting & uplighters',
        'On-site install & late-night teardown',
      ],
      howWeCustomize: [
        {
          title: 'Stage width & sightline mapping',
          description:
            'We match stage span (10ft–24ft+) to your banquet hall stage, buffet placement, and guest greeting queue.',
        },
        {
          title: 'Outfit & floral palette sync',
          description:
            'Share your reception lehenga, sherwani, saree, or gown shade for tailored rose, orchid, and drape hues.',
        },
        {
          title: 'Morning mandap-to-reception flip',
          description:
            'Hosted both events in one choultry? We plan modular frames so the stage transforms smoothly between ceremonies.',
        },
      ],
      popularDecorationOptions: [
        {
          title: 'Intimate reception frame',
          description:
            'Compact floral couple backdrop and 3200K lighting for 50–100 guests from ₹5,000.',
        },
        {
          title: 'Grand choultry & banquet stage + entry',
          description:
            'Full 18ft–24ft hall stage, couple seating, entrance arch, and welcome aisle.',
        },
        {
          title: 'Open lawn & terrace cocktail reception',
          description:
            'Weather-weighted truss frame, fairy-light canopy, and evening cocktail table blooms.',
        },
      ],
      suitableVenues: [
        'Marriage halls & choultries',
        'Hotel banquets',
        'Resort lawns',
        'Society clubhouses',
      ],
      optionalAddOns: [
        'Couple sofa / loveseat',
        'Entrance floral tunnel',
        '3200K portrait par lights',
        'Photo booth corner',
        'Welcome LED board',
      ],
      budgetConsiderations: {
        intro:
          'Reception stage decoration starts from ₹5,000 for intimate backdrops and scales with hall stage width.',
        points: [
          {
            title: 'Stage span & floral coverage',
            description:
              'Full 20ft+ fresh floral walls require significantly more stems and rigging than 10ft–12ft focal frames.',
          },
          {
            title: 'Entrance, aisle & seating add-ons',
            description:
              'Adding banquet entrance arches, candlelit aisle stands, couple loveseats, and welcome LED boards adjusts the final package.',
          },
          {
            title: 'Same-day mandap flip & venue hours',
            description:
              'Fast 2-hour stage turnarounds between morning wedding rituals and evening receptions, or late-night hotel teardown windows, affect crew sizing.',
          },
        ],
      },
      bookingProcess: [
        {
          step: 'Share venue & date',
          detail:
            'Send the choultry, hotel banquet, or lawn name, stage photo, and inspiration references.',
        },
        {
          step: 'Stage layout & quote',
          detail:
            'We propose exact stage dimensions (12ft–24ft+), floral varieties, and itemized pricing.',
        },
        {
          step: 'Venue load-in check',
          detail:
            'We coordinate service-lift access, power points, and morning-to-evening turnover windows.',
        },
        {
          step: 'Event-day execution',
          detail:
            'Stage, lighting, and entrance arches completed ahead of couple photography with same-night teardown.',
        },
      ],
      setupTimeline: [
        {
          step: 'Hall access & framing',
          detail:
            '4–5 hours prior for full banquet stages (or 2–3 hours for mandap-to-reception flips).',
        },
        {
          step: 'Florals & 3200K lighting check',
          detail: 'Finished 60 minutes before reception start for clean photography tests.',
        },
        {
          step: 'Teardown',
          detail: 'Completed the same night after dinner and family portraits wrap.',
        },
      ],
      themes: [
        {
          name: 'Royal Ivory & Gold',
          description: 'Timeless cream drapes with crystal chandeliers and white florals.',
        },
        {
          name: 'Pastel Blush & Sage',
          description: 'Soft garden-inspired romantic reception backdrop with warm fairy curtains.',
        },
        {
          name: 'Crimson & Champagne Royale',
          description: 'Deep red roses with champagne pleats and warm brass candle pedestals.',
        },
        {
          name: 'Glasshouse Tropical Chic',
          description:
            'Architectural matte frames with white orchids, eucalyptus, and warm Edison bulbs.',
        },
      ],
      areasIntro: 'We style wedding reception stages at halls and hotels across Bengaluru.',
      relatedHrefs: [
        '/services/wedding-setup',
        '/services/valima-decoration',
        '/services/engagement-decoration',
        '/services/car-decoration',
      ],
      ctaBody:
        'Share your reception date and banquet hall name in Bangalore for a tailored stage quote.',
      faqs: [
        {
          question:
            'What is the starting price for wedding reception stage decoration in Bangalore?',
          answer:
            'Intimate reception backdrop setups start from ₹5,000, while full-width banquet hall stages (16ft–24ft) with fresh floral arches, couple sofas, lighting, and entrance decor are custom quoted based on stage span and flower density.',
        },
        {
          question:
            'Can you flip our morning wedding mandap into an evening reception stage at the same choultry?',
          answer:
            'Yes. We regularly perform same-day mandap-to-reception stage transformations within 2–3 hours at Bangalore choultries so your evening portraits look completely fresh.',
        },
        {
          question: 'Do you provide couple sofas and hall entrance decoration together?',
          answer:
            'Yes. We can bundle couple loveseats, raised stage risers/carpeting (where venue permits), stage backdrop, entrance floral tunnel, and welcome standees into one coordinated reception package.',
        },
        {
          question: 'What lighting do you use so reception photos don’t have harsh glare?',
          answer:
            'We pair matte drapery with warm 3200K par lights and focused uplighters balanced for camera flashes, avoiding harsh cool-white LEDs that wash out outfits.',
        },
        {
          question: 'How early does your team set up before an evening reception?',
          answer:
            'We typically begin setup 3–5 hours before the reception start time and finish at least an hour ahead of couple pre-reception photography.',
        },
      ],
    },

    'valima-decoration': {
      slug: 'valima-decoration',
      title: 'Walima / Valima Reception Decoration in Bangalore',
      description:
        'Walima and Valima reception stage decoration in Bangalore from ₹5,000. Floral arches, couple diwans and warm lighting. 4.9★ (82 Google reviews).',
      serviceType: 'Valima decoration',
      ogImage: HERO_IMAGES.banquet,
      relatedHrefs: [
        '/services/nikah-decoration',
        '/services/reception-decoration',
        '/services/bridal-entry-decoration',
        '/services/car-decoration',
      ],
      eyebrow: 'Walima reception · Bangalore',
      headline: 'Walima / Valima Reception Decoration in Bangalore',
      subheadline:
        'Reception couple stages, floral pillars, warm chandeliers, and hall entrance arches across Bengaluru.',
      storyTitle: 'Walima setups',
      storyParagraphs: [],
      highlights: [],
      gallery: [],
      trustSignals: ['From ₹5,000', '4.9★ · 82 Google reviews'],
      waPrefill:
        "Hi We Decor! I'm planning a Walima reception in Bangalore. Date: _____. Hall: _____. Stage size: _____.",
      compact: {
        galleryOrder: [
          'reception/reception-nagarbhavi-2025-10-02-1.webp',
          'reception/reception-nagarbhavi-2025-10-02-2.webp',
          'reception/reception-nagarbhavi-2025-10-02-3.webp',
          'reception/reception-nagarbhavi-2025-10-02-4.webp',
          'reception/reception-bengaluru-2025-09-26-3.webp',
          'reception/reception-bengaluru-2026-03-01-3.webp',
          '/work/wedding/wedding-reception-floral-backdrop-bangalore.webp',
          '/work/wedding/wedding-entrance-flower-arch-decoration-bangalore.webp',
        ],
        whatWeSetUp: [
          {
            label: 'Walima couple stage',
            detail: '12×8 ft to 24×10 ft draped backdrop with gold pillars and floral arches.',
          },
          {
            label: 'Couple diwan or sofa',
            detail: 'White-and-gold tufted diwan or velvet sofa centered under the main arch.',
          },
          {
            label: 'Chandeliers and warm lighting',
            detail: 'Hanging crystal chandeliers, gold candle stands, and warm LED par lights.',
          },
          {
            label: 'Stage front florals',
            detail: 'Matching fresh rose clusters along the stage edge and side pedestals.',
          },
          {
            label: 'Hall entrance arch',
            detail: 'Floral doorway arch and welcome board at the Shadi Mahal or hotel lobby.',
          },
        ],
        packages: [
          {
            name: 'Intimate Reception Backdrop',
            priceLabel: 'From ₹5,000',
            inclusions: [
              '8×8 ft draped backdrop with floral header',
              'Warm focus lighting',
              'Compact front floral clusters',
              'Setup and same-night teardown',
            ],
          },
          {
            name: 'Shadi Mahal Walima Stage',
            priceLabel: 'Custom quote on WhatsApp',
            inclusions: [
              '16×10 ft multi-pillar floral stage',
              'White-and-gold couple diwan',
              'Gold candle stands and stage wash lights',
              'Hall entrance welcome easel',
            ],
          },
          {
            name: 'Grand Banquet Walima',
            priceLabel: 'Custom quote on WhatsApp',
            inclusions: [
              '20×10 ft+ custom floral facade and ceiling drapes',
              'Crystal chandeliers and full stage carpet',
              'Full entrance arch and walkway florals',
              'Dedicated crew for same-day hall turnaround',
            ],
          },
        ],
        recentSetup: {
          areaAndDate: 'Nagarbhavi · October 2025',
          summary:
            'In October 2025, we styled a Walima reception stage in Nagarbhavi with criss-cross white drapes, five gold pillars with white and lavender floral clusters, tall gold candle stands, and a white-and-gold diwan.',
        },
        bookingSteps: [
          'Send your Walima date, Shadi Mahal or hotel name, and stage size on WhatsApp.',
          'Pick your backdrop palette and confirm the fixed quote on WhatsApp.',
          'Our crew installs 3 to 4 hours before dinner and clears up after the reception.',
        ],
      },
      faqs: [
        {
          question: 'How much does Walima stage decoration cost in Bangalore?',
          answer:
            'Simple reception backdrops start from ₹5,000. Full Shadi Mahal and banquet hall Walima stages with couple diwans, chandeliers, and entrance arches are quoted based on stage width and floral density.',
        },
        {
          question: 'Do you decorate Shadi Mahals and hotel banquet halls?',
          answer:
            'Yes. We work across Shadi Mahals, convention halls, and hotel ballrooms in Bengaluru and coordinate load-in directly with the hall manager.',
        },
        {
          question: 'What colours work best for an evening Walima reception?',
          answer:
            'Ivory, white, gold, sage green, blush pink, and deep teal photograph cleanly under warm evening stage lighting.',
        },
        {
          question: 'Are couple seating and stage lighting included?',
          answer:
            'Yes. Hall Walima packages include a couple diwan or sofa plus warm LED par lights so portraits have even lighting.',
        },
        {
          question: 'How much setup time do you need before guests arrive?',
          answer:
            'We need 3 to 4 hours for a full Walima stage and entrance arch, and complete teardown after the event.',
        },
      ],
    },
    'mehndi-decoration': {
      slug: 'mehndi-decoration',
      compact: {
        whatWeSetUp: [
          {
            label: 'Colour drape backdrop',
            detail: 'Orange, pink, yellow and green drapes, 8 ft to 12 ft.',
          },
          {
            label: 'Flower header and strings',
            detail: 'Fresh flowers along the top and hanging strings.',
          },
          {
            label: 'Fairy lights and tassels',
            detail: 'Warm lights and tassel strings over the drapes.',
          },
          { label: 'Bride seating', detail: 'Chair or low seat with cushions.' },
          { label: 'Name or neon sign', detail: '"Mehndi" or name neon on request.' },
        ],
        packages: [
          {
            name: 'Home Mehndi Backdrop',
            priceLabel: 'From ₹5,000',
            inclusions: [
              '8×8 ft colour drape backdrop',
              'Flower header',
              'Fairy lights',
              'Setup and teardown',
            ],
          },
          {
            name: 'Terrace or Hall Mehndi',
            priceLabel: 'Custom quote on WhatsApp',
            inclusions: [
              'Larger drape stage',
              'Flower strings and tassels',
              'Bride seating and floor cushions',
              'Neon sign',
            ],
          },
        ],
        recentSetup: {
          areaAndDate: 'Bengaluru · July 2026',
          summary:
            'In July 2026, we set up a Mehndi backdrop with orange, pink, yellow and red drapes, fairy lights, a fresh flower header and hanging tassel strings.',
        },
        bookingSteps: [
          'Send the date, area and a photo of the space on WhatsApp.',
          'Pick colours and confirm the fixed quote on WhatsApp.',
          'We set up before the function and clear up after.',
        ],
        galleryOrder: [
          'mehndi/mehndi-bengaluru-2026-07-27-1.webp',
          'mehndi/mehndi-bengaluru-2025-11-27-2.webp',
          'mehndi/mehndi-bengaluru-2026-08-14-1.webp',
          'mehndi/mehndi-vijayanagar-2026-04-23-4.webp',
          'mehndi/mehndi-bengaluru-2026-07-27-2.webp',
          'mehndi/mehndi-bengaluru-2025-11-27-1.webp',
          'mehndi/mehndi-bengaluru-2026-08-14-2.webp',
          'mehndi/mehndi-bengaluru-2026-05-18-4.webp',
        ],
      },
      title: 'Mehndi Decoration in Bangalore — From ₹5,000',
      description:
        'Mehndi ceremony decoration in Bangalore from ₹5,000 — marigold backdrops, colorful drapes, cushion seating & terrace setups across Bengaluru. 4.9★ rated.',
      serviceType: 'Mehndi decoration',
      ogImage: SERVICE_IMAGES.haldi,
      eyebrow: 'Mehndi · Sangeet · Home & Terrace · Bangalore',
      headline: 'Mehndi Decoration in Bangalore',
      subheadline:
        'Bright drape backdrops, fresh flower headers, fairy lights and low seating for Mehndi at home, on terraces and in halls.',
      storyTitle: 'Built for relaxed seating, music, and hours of henna',
      storyParagraphs: [
        'A Mehndi function runs for hours while guests chat, apply henna, and dance. Instead of stiff formal stages, we style vibrant floral backdrops with comfortable bridal seating, bolsters, and clear space for mehndi artists.',
        'From compact apartment living rooms to breezy villa terraces and banquet lawns, our setups stay bright in afternoon sunlight and warm under evening fairy lights.',
      ],
      highlights: [
        {
          title: 'Vibrant drapes & floral pops',
          description:
            'Lime green, fuchsia, mustard, and marigold palettes with jasmine and rose garlands.',
        },
        {
          title: 'Mehndi seating & bolsters',
          description:
            'Proportioned bridal seating zones with clear side space for mehndi artists and photographers.',
        },
        {
          title: 'Terrace & courtyard ready',
          description:
            'Weighted canopies, pom-poms, kaleere hangings, and fairy lights built for open-air breezes.',
        },
        {
          title: 'Home-to-venue flexibility',
          description:
            'Apartment-safe freestanding frames or full banquet lawn setups across Bangalore.',
        },
      ],
      gallery: [
        img('mehndi', 0, 'Vibrant Mehndi ceremony floral backdrop in Bangalore'),
        img('mehndi', 1, 'Colorful home Mehndi drape and seating styling in Bengaluru'),
        img('haldi', 0, 'Marigold and brass urli accents adaptable for daytime Mehndi rituals'),
      ],
      trustSignals: [
        'From ₹5,000 packages',
        'Apartment & terrace ready',
        '4.9★ · 82 Google reviews',
      ],
      waPrefill:
        'Hi We Decor! I need Mehndi decoration in Bangalore. Date: _____. Area: _____. Home, Terrace, or Hall: _____.',
      whyChooseUsEyebrow: 'Why Bangalore brides book us for Mehndi',
      whyChoose: [
        {
          title: 'Artist-friendly spacing',
          text: 'We keep good light and comfortable reach around the bride’s chair or diwan.',
        },
        {
          title: 'Day-to-night lighting',
          text: 'Warm fairy lights keep the backdrop glowing once sunset hits.',
        },
        {
          title: 'Combine with Haldi',
          text: 'Bundle your Mehndi and Haldi decor with coordinated yet distinct colour themes.',
        },
      ],
      styles: [
        {
          title: 'Rajasthani / Boho drape & marigold',
          description: 'Bright jewel-toned drapes, marigold strings, and brass urli bowls.',
        },
        {
          title: 'Garden pastel & jasmine',
          description: 'Mint, blush, and fresh jasmine garlands for breezy afternoon terraces.',
        },
        {
          title: 'Gota patti & bangle backdrop',
          description: 'Traditional festive hangings with mirror and floral highlights.',
        },
        {
          title: 'Mehndi + Sangeet evening stage',
          description: 'Wider backdrop with dance-floor clearances and warm uplighting.',
        },
      ],
      idealOccasions: [
        'Bridal Mehndi at home',
        'Terrace & rooftop Mehndi parties',
        'Combined Mehndi & Sangeet evenings',
        'Apartment clubhouse Mehndi functions',
      ],
      included: [
        'Backdrop frame & colourful fabric drapes',
        'Fresh marigold / floral accents',
        'Warm fairy lighting',
        'On-time setup & post-event teardown',
      ],
      howWeCustomize: [
        {
          title: 'Outfit & seating check',
          description: 'Match drapes and flowers to your green/yellow/pink Mehndi lehenga.',
        },
        {
          title: 'Indoor vs. outdoor rigging',
          description: 'Weighted outdoor stands for terraces; slim zero-drill frames for flats.',
        },
      ],
      popularDecorationOptions: [
        {
          title: 'Home Mehndi focal corner',
          description: 'Compact floral & drape backdrop starting from ₹5,000.',
        },
        {
          title: 'Terrace / Lawn Mehndi canopy',
          description: 'Full overhead canopy, bolsters, cushions, and entrance hangings.',
        },
      ],
      suitableVenues: ['Apartments & flats', 'Villa terraces', 'Clubhouses', 'Banquet lawns'],
      optionalAddOns: [
        'Diwan & cushion seating',
        'Floral jhoola accents',
        'Entrance toran & umbrellas',
      ],
      budgetConsiderations: {
        intro:
          'Mehndi setups start from ₹5,000 for home backdrops and scale with canopy and seating coverage.',
        points: [
          {
            title: 'Backdrop vs. full canopy',
            description:
              'A wall backdrop starts at ₹5,000; overhead terrace canopies and lounge seating scale up.',
          },
          {
            title: 'Fresh vs. mixed florals',
            description: 'Marigold and jasmine mixes keep costs efficient while looking lush.',
          },
        ],
      },
      bookingProcess: [
        {
          step: 'Share venue & date',
          detail: 'Send your date, locality, and space photo on WhatsApp.',
        },
        {
          step: 'Pick your palette',
          detail: 'Choose boho jewel tones, marigold yellow, or pastel garden.',
        },
        { step: 'Setup & enjoy', detail: 'Installed ahead of your mehndi artist’s arrival.' },
      ],
      setupTimeline: [
        { step: 'Setup', detail: '90–150 minutes prior to event start.' },
        { step: 'Teardown', detail: 'Scheduled after the event concludes.' },
      ],
      themes: [
        {
          name: 'Emerald & Marigold',
          description: 'Lush green drapes with bright marigold and jasmine.',
        },
        {
          name: 'Fuchsia & Tangerine Boho',
          description: 'Festive jewel tones with pom-poms and fairy lights.',
        },
      ],
      areasIntro: 'Serving homes, terraces, and party halls across all Bangalore localities.',
      relatedHrefs: [
        '/services/haldi-decoration',
        '/services/bridal-shower-decoration',
        '/services/wedding-setup',
        '/services/terrace-decoration',
      ],
      ctaBody:
        'Send your Mehndi date, area, and venue photo for a tailored Bangalore quote starting from ₹5,000.',
      faqs: [
        {
          question: 'How much does Mehndi decoration cost in Bangalore?',
          answer:
            'Home Mehndi decoration in Bangalore starts from ₹5,000 for a colourful floral and drape backdrop, scaling up for terrace canopies, bolster seating, and larger hall stages.',
        },
        {
          question: 'Can you do both Mehndi and Haldi decorations on consecutive days?',
          answer:
            'Yes. Many Bangalore families book both functions together with distinct palettes and coordinated teardown/re-setup scheduling.',
        },
        {
          question: 'Do you provide cushion seating or jhoola styling for Mehndi?',
          answer:
            'Yes, we can add bolsters, floor cushions, rugs, or floral swing styling depending on your terrace or hall space.',
        },
      ],
    },

    'bridal-shower-decoration': {
      slug: 'bridal-shower-decoration',
      compact: {
        whatWeSetUp: [
          { label: 'Balloon arch', detail: 'Arch in gold, white or pastel colours.' },
          { label: 'Bride-to-Be neon', detail: 'Neon sign over the backdrop.' },
          { label: 'Welcome board', detail: 'Printed board with the bride’s name.' },
          { label: 'Seating', detail: 'Sofa or chairs for the bride and friends.' },
          { label: 'Table styling', detail: 'Runner and flowers for brunch or dinner tables.' },
        ],
        packages: [
          {
            name: 'Home Bride-to-Be Setup',
            priceLabel: 'From ₹5,000',
            inclusions: ['Balloon or drape backdrop', 'Bride-to-Be neon', 'Setup and teardown'],
          },
          {
            name: 'Hotel or Terrace Party',
            priceLabel: 'Custom quote on WhatsApp',
            inclusions: [
              'Balloon arch and welcome board',
              'Table runner and flowers',
              'Seating area styling',
            ],
          },
        ],
        recentSetup: {
          areaAndDate: 'Nagarbhavi · January 2026',
          summary:
            'In January 2026, we set up a bridal shower in Nagarbhavi with a "Bridal Shower" board showing a painted bride, framed by red and white roses.',
        },
        bookingSteps: [
          'Send the date, venue and the bride’s name on WhatsApp.',
          'Pick colours and confirm the fixed quote on WhatsApp.',
          'We finish before the bride arrives and clear up after.',
        ],
        galleryOrder: [
          'bridal-shower/bridal-shower-bengaluru-2026-04-04-1.webp',
          'bridal-shower/bridal-shower-bengaluru-2026-08-04-1.webp',
          'bridal-shower/bridal-shower-nagarbhavi-2026-01-17-1.webp',
          'bridal-shower/bridal-shower-bengaluru-2025-12-06-4.webp',
          'bridal-shower/bridal-shower-jp-nagar-2025-12-25-1.webp',
          'bridal-shower/bridal-shower-bengaluru-2026-08-04-2.webp',
          'bridal-shower/bridal-shower-ulsoor-2025-10-11-1.webp',
          'bridal-shower/bridal-shower-jp-nagar-2025-12-25-4.webp',
        ],
      },
      title: 'Bridal Shower Decoration in Bangalore — From ₹5,000',
      description:
        'Bridal shower, Bride-to-Be & bachelorette decoration in Bangalore from ₹5,000 — pastel balloon arches, neon signage, room & terrace setups. 4.9★ rated.',
      serviceType: 'Bridal shower decoration',
      ogImage: SERVICE_IMAGES.roomDecor,
      eyebrow: 'Bridal Shower · Bride-to-Be · Bachelorette · Bangalore',
      headline: 'Bridal Shower Decoration in Bangalore',
      subheadline:
        'Balloon arches, Bride-to-Be neon signs, welcome boards and table styling for homes, hotels and terraces across Bengaluru.',
      storyTitle: 'Designed for effortless group photos and surprise reveals',
      storyParagraphs: [
        'Whether bridesmaids are planning a secret hotel-room reveal, a living-room high tea, or a rooftop bachelorette dinner, the backdrop needs to pop in phone portraits and Reels.',
        'We match chrome, pastel, or rose-gold balloons with fresh baby’s breath, shimmer curtains, and clean Bride-to-Be signage—installed fast before the bride walks in.',
      ],
      highlights: [
        {
          title: 'Bride-to-Be neon & ring arches',
          description:
            'Custom pastel, blush, pearl, and rose-gold organic balloon garlands with warm neon signs.',
        },
        {
          title: 'Hotel, café & home ready',
          description:
            'Damage-free freestanding frames ideal for Bangalore hotels, private dining rooms, and flats.',
        },
        {
          title: 'Dessert & mimosa table accents',
          description:
            'Coordinated cake plinths, table florals, and fairy lights around your celebration table.',
        },
        {
          title: 'Quiet surprise execution',
          description:
            'Our team completes setup in 60–90 minutes so the reveal stays a true surprise.',
        },
      ],
      gallery: [
        img('bridal-shower', 0, 'Pastel Bride-to-Be balloon backdrop in Ulsoor, Bangalore'),
        img('bridal-shower', 1, 'Bridal shower room and floral arch setup in Bengaluru'),
        img('room decor', 0, 'Surprise bridal bedroom decoration with balloons and lights'),
      ],
      trustSignals: ['Hotel & home safe', '60–90 min surprise setup', '4.9★ · 82 Google reviews'],
      waPrefill:
        'Hi We Decor! I need Bridal Shower / Bride-to-Be decoration in Bangalore. Date: _____. Area/Hotel: _____. Theme/Colours: _____.',
      whyChooseUsEyebrow: 'Why bridesmaids book We Decor',
      whyChoose: [
        {
          title: 'Zero wall marks',
          text: 'Hotels and rented apartments stay damage-free with weighted stands and gentle clips.',
        },
        {
          title: 'Custom colour palettes',
          text: 'Sage & cream, blush & rose gold, lavender, or classic champagne white.',
        },
        {
          title: 'Picture-ready lighting',
          text: 'Warm fairy lights and ring backdrops balanced for evening indoor photos.',
        },
      ],
      styles: [
        {
          title: 'Blush & Rose-Gold Glam',
          description:
            'Organic pearl-pink and rose-gold balloons with shimmer backdrop and neon sign.',
        },
        {
          title: 'Champagne & Baby’s Breath',
          description: 'Soft ivory balloons paired with fresh floral clusters for classy brunches.',
        },
        {
          title: 'Hotel Suite Surprise',
          description: 'Bed-frame florals, ceiling balloons, fairy lights, and welcome easel.',
        },
        {
          title: 'Rooftop Bachelorette Cabana',
          description: 'Canopy tent with cushions, candles, and fairy lights for evening toasts.',
        },
      ],
      idealOccasions: [
        'Bride-to-Be surprise parties',
        'Bridal shower brunches & high teas',
        'Bachelorette hotel suite reveals',
        'Mehendi-eve bridesmaids gatherings',
      ],
      included: [
        'Backdrop frame or shimmer wall',
        'Organic pastel / chrome balloon arch',
        'Bride-to-Be signage & fairy lights',
        'On-site installation & teardown',
      ],
      howWeCustomize: [
        {
          title: 'Dress-code matching',
          description: 'Match balloon shades to the bridesmaids’ outfits or bride’s sash.',
        },
        {
          title: 'Space-smart sizing',
          description: 'Sized cleanly for hotel bedrooms, café corners, or 2BHK living rooms.',
        },
      ],
      popularDecorationOptions: [
        {
          title: 'Home / Hotel Bride-to-Be backdrop',
          description: 'Balloon ring or arch with neon sign and lights starting from ₹5,000.',
        },
        {
          title: 'Full room + dessert table setup',
          description: 'Backdrop, cake plinth, room balloons, and floral table accents.',
        },
      ],
      suitableVenues: [
        'Hotels & suites',
        'Apartments',
        'Cafés & private dining',
        'Terraces & cabanas',
      ],
      optionalAddOns: ['Cake pedestal plinths', 'Fresh floral clusters', 'Custom bride name board'],
      budgetConsiderations: {
        intro: 'Bridal shower setups start from ₹5,000 across Bangalore.',
        points: [
          {
            title: 'Fresh florals & shimmer walls',
            description:
              'Adding sequin shimmer panels or fresh roses scales above standard balloon rings.',
          },
          {
            title: 'Cabana & furniture add-ons',
            description: 'Rooftop canopy tents and low lounge seating adjust the final scope.',
          },
        ],
      },
      bookingProcess: [
        {
          step: 'Send space photo',
          detail: 'WhatsApp the room, hotel, or café photo with your date.',
        },
        { step: 'Pick colours', detail: 'Choose your palette and neon sign text.' },
        { step: 'Surprise reveal', detail: 'We set up before the bride arrives.' },
      ],
      setupTimeline: [
        { step: 'Setup', detail: '60–90 minutes before the bride’s arrival.' },
        { step: 'Teardown', detail: 'Same night or next morning per hotel/home timing.' },
      ],
      themes: [
        {
          name: 'Pearl & Rose Gold',
          description: 'Warm metallic chrome with blush pastel balloons.',
        },
        { name: 'Sage & Ivory', description: 'Clean botanical tones with soft white florals.' },
      ],
      areasIntro: 'Serving hotels, cafés, and apartments across all Bangalore neighbourhoods.',
      relatedHrefs: [
        '/services/room-decoration',
        '/services/balloon-decoration',
        '/services/proposal-decoration',
        '/services/mehndi-decoration',
      ],
      ctaBody:
        'Share your Bridal Shower date, Bangalore area, and colour palette for a quick quote.',
      faqs: [
        {
          question:
            'What is the starting price for Bride-to-Be / Bridal Shower decoration in Bangalore?',
          answer:
            'Bridal shower and Bride-to-Be setups start from ₹5,000 for a complete balloon arch, backdrop, lighting, and signage setup across Bangalore.',
        },
        {
          question: 'Do Bangalore hotels allow your balloon & backdrop setups?',
          answer:
            'Yes. We use freestanding frames and hotel-safe non-marking adhesives so suites and private dining rooms stay 100% undamaged.',
        },
        {
          question: 'Can you set up while we take the bride out for lunch?',
          answer:
            'Yes, just coordinate access with a friend or hotel concierge and we will complete the reveal setup within 60–90 minutes.',
        },
      ],
    },

    'housewarming-decoration': {
      slug: 'housewarming-decoration',
      compact: {
        whatWeSetUp: [
          {
            label: 'Mango-leaf toran',
            detail: 'Fresh mango leaves and marigold over the main door.',
          },
          { label: 'Doorway garlands', detail: 'Marigold and jasmine strings on the door frame.' },
          { label: 'Puja room flowers', detail: 'Flowers around the puja area.' },
          { label: 'Staircase garlands', detail: 'Strings along the railing.' },
          { label: 'Early setup', detail: 'Done before your muhurat time.' },
        ],
        packages: [
          {
            name: 'Doorway & Puja Flowers',
            priceLabel: 'From ₹5,000',
            inclusions: [
              'Main door toran and garlands',
              'Puja room flowers',
              'Setup before muhurat',
            ],
          },
          {
            name: 'Full Home Flowers',
            priceLabel: 'Custom quote on WhatsApp',
            inclusions: ['All doors and staircase', 'Puja backdrop', 'Entrance flowers'],
          },
        ],
        bookingSteps: [
          'Send the date, muhurat time and area on WhatsApp.',
          'Pick flowers and confirm the fixed quote on WhatsApp.',
          'We set up early morning before the muhurat.',
        ],
      },
      title: 'Housewarming Decoration in Bangalore — From ₹5,000',
      description:
        'Griha Pravesh & housewarming flower decoration in Bangalore from ₹5,000 — fresh mango leaves, marigold doorways, staircase florals & puja backdrops. 4.9★.',
      serviceType: 'Housewarming decoration',
      ogImage: SERVICE_IMAGES.haldi,
      eyebrow: 'Griha Pravesh · Housewarming · Fresh Florals · Bangalore',
      headline: 'Housewarming & Griha Pravesh Flower Decoration in Bangalore',
      subheadline:
        'Fresh marigold, jasmine and mango-leaf torans, doorway garlands, staircase flowers and puja room florals, set up before your muhurat.',
      storyTitle: 'Fresh blooms ready before your dawn Griha Pravesh muhurat',
      storyParagraphs: [
        'Griha Pravesh ceremonies in Bangalore often begin between 5:30 AM and 8:00 AM. Our floral team sources fresh marigold, jasmine, roses, and mango leaves and completes main-door, balcony, and puja room styling before your guests arrive.',
        'Every garland is tied using gentle ribbons and soft hooks so newly painted walls, teakwood doors, and marble doorways remain spotless.',
      ],
      highlights: [
        {
          title: 'Main door & foyer torans',
          description:
            'Lush mango-leaf, marigold, and jasmine garlands framing your new entrance cleanly.',
        },
        {
          title: 'Staircase & balcony garlands',
          description:
            'Coordinated floral drapes for duplex villas, independent homes, and apartment foyers.',
        },
        {
          title: 'Puja room & homa backdrops',
          description:
            'Fragrant jasmine, rose, and banana-leaf accents framed around your altar without blocking smoke or space.',
        },
        {
          title: 'Zero-mark fresh paint protection',
          description:
            'No nails, heavy tape, or dripping water—safe for brand-new paint and polished wood.',
        },
      ],
      gallery: [
        img('haldi', 0, 'Fresh marigold and traditional floral doorway setup in Bangalore'),
        img('wedding', 0, 'Fresh jasmine and rose floral garlands for home ceremony entrances'),
        img('haldi', 1, 'Traditional brass urli and fresh flower styling for housewarming pujas'),
      ],
      trustSignals: ['Dawn muhurat slots', 'Fresh-paint safe', '4.9★ · 82 Google reviews'],
      waPrefill:
        'Hi We Decor! I need Housewarming / Griha Pravesh flower decoration in Bangalore. Date: _____. Area: _____. Flat or Villa: _____.',
      whyChooseUsEyebrow: 'Why new homeowners trust We Decor',
      whyChoose: [
        {
          title: 'Fresh-paint safe mounting',
          text: 'We use soft satin ties and zero-residue methods to protect newly finished walls and doors.',
        },
        {
          title: 'Pre-dawn punctuality',
          text: 'Available for early-morning Griha Pravesh muhurats across all Bangalore zones.',
        },
        {
          title: 'Complete home coverage',
          text: 'Main gate, foyer door, staircase railings, balcony, and puja area styled together.',
        },
      ],
      styles: [
        {
          title: 'Classic Marigold & Mango Leaf',
          description: 'Bright orange/yellow marigold with fragrant mango leaves and jasmine tips.',
        },
        {
          title: 'Jasmine & White Rose Elegance',
          description: 'Serene South Indian floral framing for apartments and modern villas.',
        },
        {
          title: 'Lotus, Banana Leaf & Urli',
          description: 'Traditional ceremonial foyer and puja altar styling with brass urlis.',
        },
        {
          title: 'Full Villa Gate-to-Staircase',
          description:
            'Compound gate arch, main door toran, staircase railing florals, and puja corner.',
        },
      ],
      idealOccasions: [
        'New apartment Griha Pravesh',
        'Independent villa housewarming',
        'Office / showroom opening pujas',
        'Satyanarayana Puja & family blessings',
      ],
      included: [
        'Fresh marigold, jasmine & mango-leaf garlands',
        'Main-door toran & puja backdrop framing',
        'Brass urli floral accents (as quoted)',
        'Early-morning installation',
      ],
      howWeCustomize: [
        {
          title: 'Doorway & staircase photos',
          description:
            'Send photos of your main door, foyer, and staircase so we measure exact garland lengths.',
        },
        {
          title: 'Muhurat timing',
          description: 'We schedule finish time 30–45 minutes before your priest’s arrival.',
        },
      ],
      popularDecorationOptions: [
        {
          title: 'Apartment Griha Pravesh package',
          description: 'Main door, balcony, and puja room fresh florals starting from ₹5,000.',
        },
        {
          title: 'Full Villa & Staircase florals',
          description: 'Gate arch, main entrance, staircase railings, and living-room urlis.',
        },
      ],
      suitableVenues: [
        'New apartments',
        'Gated community villas',
        'Independent houses',
        'New offices',
      ],
      optionalAddOns: [
        'Gate floral arch',
        'Staircase railing drapes',
        'Extra brass urlis & floating petals',
      ],
      budgetConsiderations: {
        intro: 'Housewarming flower decoration starts from ₹5,000 for apartment setups.',
        points: [
          {
            title: 'Apartment vs. multi-floor villa',
            description:
              'Covering 2-floor staircases and compound gates requires extra garland footage.',
          },
          {
            title: 'Flower mix',
            description:
              'Adding lotus, orchids, or dense jasmine strings scales above marigold base packages.',
          },
        ],
      },
      bookingProcess: [
        {
          step: 'Send home photos',
          detail: 'Share photos of your main door, puja area, and muhurat time.',
        },
        {
          step: 'Confirm floral plan',
          detail: 'Pick marigold-jasmine or rose-lotus combinations.',
        },
        { step: 'Dawn setup', detail: 'Installed fresh and spotless before your ceremony starts.' },
      ],
      setupTimeline: [
        { step: 'Early morning setup', detail: '60–90 minutes before your Griha Pravesh muhurat.' },
      ],
      themes: [
        {
          name: 'Auspicious Marigold & Mango',
          description: 'Classic orange, yellow, and fresh green leaves.',
        },
        {
          name: 'Ivory Jasmine & Lotus',
          description: 'Fragrant white jasmine with pink lotus highlights.',
        },
      ],
      areasIntro: 'Serving new homes and gated communities across all Bangalore areas.',
      relatedHrefs: [
        '/services/floral-decoration',
        '/services/home-decoration',
        '/services/haldi-decoration',
        '/services/naming-ceremony-decoration',
      ],
      ctaBody:
        'Send your Griha Pravesh date, area, and doorway photos for a fresh-paint-safe Bangalore quote.',
      faqs: [
        {
          question:
            'How much does Griha Pravesh / housewarming flower decoration cost in Bangalore?',
          answer:
            'Apartment housewarming decoration in Bangalore starts from ₹5,000 for main-doorway torans, puja room florals, and foyer accents, scaling for multi-floor villa staircases and gate arches.',
        },
        {
          question: 'Can your team arrive at 5:30 AM or 6:00 AM for an early muhurat?',
          answer:
            'Yes. Dawn Griha Pravesh setups are routine for our Bangalore floral crew—we finish before your priest and family arrive.',
        },
        {
          question: 'Will garlands stain or scratch newly painted walls?',
          answer:
            'No. We use soft satin ribbons and paint-safe fixing points with zero nails or harsh tape.',
        },
      ],
    },

    'baat-pakki-decoration': {
      slug: 'baat-pakki-decoration',
      title: 'Baat Pakki, Roka & Mangni Decoration in Bangalore',
      description:
        'Baat Pakki, Roka and Mangni ceremony decoration in Bangalore from ₹5,000. Home floral backdrops, seating and warm lighting. 4.9★ (82 Google reviews).',
      serviceType: 'Baat Pakki decoration',
      ogImage: HERO_IMAGES.engagement,
      relatedHrefs: [
        '/services/engagement-decoration',
        '/services/nikah-decoration',
        '/services/floral-decoration',
        '/services/flower-garlands-bouquets',
      ],
      eyebrow: 'Baat Pakki · Roka · Mangni · Bangalore',
      headline: 'Baat Pakki, Roka & Mangni Decoration in Bangalore',
      subheadline:
        'Apartment-friendly floral backdrops, sofa framing, and gift-display styling for intimate family ceremonies at home.',
      storyTitle: 'Baat Pakki & Roka setups',
      storyParagraphs: [],
      highlights: [],
      gallery: [],
      trustSignals: ['From ₹5,000', '4.9★ · 82 Google reviews'],
      waPrefill:
        "Hi We Decor! I'm planning a Baat Pakki / Roka at home in Bangalore. Date: _____. Locality: _____.",
      compact: {
        whatWeSetUp: [
          {
            label: 'Circular or arch backdrop',
            detail: '6×6 ft or 8×8 ft freestanding ring or drape frame sized for living rooms.',
          },
          {
            label: 'Family sofa framing',
            detail: 'Fresh rose and greenery clusters arranged cleanly behind your home sofa.',
          },
          {
            label: 'Shagun and gift display',
            detail: 'Dressed side table or pedestal for sweets, dry-fruit trays, and gift boxes.',
          },
          {
            label: 'Warm fairy lights',
            detail: 'Soft warm curtain lights so home photos stay bright without harsh flash.',
          },
          {
            label: 'Doorway welcome floral',
            detail: 'Simple floral bunch or welcome board at your apartment entrance.',
          },
        ],
        packages: [
          {
            name: 'Living-Room Ring Setup',
            priceLabel: 'From ₹5,000',
            inclusions: [
              '6×6 ft floral ring or drape backdrop',
              'Warm fairy lights behind sofa',
              'Zero-mark freestanding base',
              'Same-evening or next-day teardown',
            ],
          },
          {
            name: 'Full Home Baat Pakki / Roka',
            priceLabel: 'Custom quote on WhatsApp',
            inclusions: [
              '8×8 ft pastel floral and drape backdrop',
              'Shagun and gift-tray table styling',
              'Doorway welcome easel and floral accents',
              'Warm LED focus lighting',
            ],
          },
          {
            name: 'Clubhouse Party Hall Setup',
            priceLabel: 'Custom quote on WhatsApp',
            inclusions: [
              '10×8 ft floral arch with couple seating',
              'Side floral pedestals',
              'Entrance welcome stand',
              'Full setup and cleanup',
            ],
          },
        ],
        recentSetup: {
          areaAndDate: 'Hanumanthanagar · July 2025',
          summary:
            'In July 2025, we built a ring-ceremony stage in Hanumanthanagar with a circular floral frame, cream drapes, crystal chandeliers and red roses along the stage front.',
        },
        bookingSteps: [
          'Send a photo of your living room or clubhouse and your ceremony date on WhatsApp.',
          'Pick a compact floral frame and confirm the fixed quote on WhatsApp.',
          'We set up in 90 minutes with zero wall marks and clear up after the function.',
        ],
      },
      faqs: [
        {
          question: 'How much does Baat Pakki or Roka decoration cost at home?',
          answer:
            'Home Baat Pakki, Roka, and Mangni backdrops start from ₹5,000 for a compact floral ring or draped frame. Adding gift-table styling and entrance florals is quoted based on your room.',
        },
        {
          question: 'Will the backdrop fit in a 2BHK or 3BHK living room?',
          answer:
            'Yes. We scale frames to 6 ft or 8 ft wide so they sit neatly behind your existing sofa without blocking doors or dining areas.',
        },
        {
          question: 'Do you tape or drill anything into painted apartment walls?',
          answer:
            'Never. Every frame uses weighted freestanding bases with floor pads so your paint and tiles stay untouched.',
        },
        {
          question: 'How long does a home Roka or Baat Pakki setup take?',
          answer:
            'Installation takes about 90 minutes, and we can often accommodate bookings with 2 to 3 days notice.',
        },
      ],
    },
    'shukrana-decoration': {
      slug: 'shukrana-decoration',
      title: 'Shukrana Decoration in Bangalore — From ₹5,000',
      description:
        'Shukrana decoration in Bangalore from ₹5,000. Home prayer backdrops with fresh roses, jasmine and soft fabric drapes. 4.9★ (82 Google reviews). Free quote.',
      serviceType: 'Shukrana decoration',
      ogImage: HERO_IMAGES.engagement,
      relatedHrefs: [
        '/services/nikah-decoration',
        '/services/baat-pakki-decoration',
        '/services/floral-decoration',
        '/services/home-decoration',
      ],
      eyebrow: 'Shukrana · Home prayer gathering · Bangalore',
      headline: 'Shukrana Decoration in Bangalore',
      subheadline:
        'Soft fabric drapes, fresh rose and jasmine backdrops, and tidy home seating for Shukrana prayer gatherings.',
      storyTitle: 'Shukrana home setups',
      storyParagraphs: [],
      highlights: [],
      gallery: [],
      trustSignals: ['From ₹5,000', '4.9★ · 82 Google reviews'],
      waPrefill:
        "Hi We Decor! I'm planning a Shukrana prayer gathering at home in Bangalore. Date: _____. Locality: _____.",
      compact: {
        galleryOrder: [
          'mehndi/mehndi-bengaluru-2026-05-18-1.webp',
          'mehndi/mehndi-bengaluru-2026-05-18-2.webp',
          'mehndi/mehndi-bengaluru-2026-05-18-3.webp',
          'haldi/haldi-ulsoor-2025-08-16-3.webp',
          'haldi/haldi-ulsoor-2025-08-16-4.webp',
          'engagement/engagement-gottigere-2025-12-26-1.webp',
          'engagement/engagement-gottigere-2025-12-26-2.webp',
        ],
        whatWeSetUp: [
          {
            label: 'Soft draped focal wall',
            detail:
              '6×6 ft or 8×8 ft ivory, white, or pastel sheer drapes sized for your living room.',
          },
          {
            label: 'Fresh floral header',
            detail:
              'Roses, chrysanthemums, and jasmine garlands along the top frame and side tie-backs.',
          },
          {
            label: 'Compact family seating',
            detail: 'Cleanly framed sofa or floor rug area without blocking prayer space.',
          },
          {
            label: 'Warm ambient lighting',
            detail: 'Soft fairy lights or warm LED spots for calm evening gatherings.',
          },
          {
            label: 'Zero-mark home stands',
            detail: 'Freestanding frames that fold flat for apartment lifts and staircases.',
          },
        ],
        packages: [
          {
            name: 'Living-Room Shukrana Backdrop',
            priceLabel: 'From ₹5,000',
            inclusions: [
              '8×8 ft white or pastel sheer drape backdrop',
              'Fresh rose and chrysanthemum header',
              'Matching side floral tie-backs',
              'Freestanding setup and teardown',
            ],
          },
          {
            name: 'Full Home Prayer & Dining Setup',
            priceLabel: 'Custom quote on WhatsApp',
            inclusions: [
              '10×8 ft floral and drape backdrop',
              'Entryway floral welcome bunch',
              'Warm fairy lighting',
              'Dining or sweet-tray table accents',
            ],
          },
        ],
        recentSetup: {
          areaAndDate: 'A setup we built · Bengaluru · May 2026',
          summary:
            'In May 2026, we built an indoor backdrop in Bengaluru with white and lavender sheer drapes, a white-and-purple chrysanthemum header, matching side tie-backs, and a patterned floor rug.',
        },
        bookingSteps: [
          'Send a photo of your living room and your Shukrana date on WhatsApp.',
          'Choose your drape colour and floral density, and confirm the fixed quote on WhatsApp.',
          'We set up quietly in 90 minutes before family arrives and clear up as scheduled.',
        ],
      },
      faqs: [
        {
          question: 'How much does Shukrana home decoration cost in Bangalore?',
          answer:
            'Home Shukrana backdrops start from ₹5,000 for sheer drapes, a fresh floral header, and side tie-backs. Adding entrance florals or extra room accents is quoted based on space.',
        },
        {
          question: 'Can you keep the setup understated for a home prayer?',
          answer:
            'Yes. We focus on clean white, ivory, or soft pastel drapes with fresh roses and jasmine, avoiding loud neon signs or heavy props.',
        },
        {
          question: 'Do you set up in older homes or apartments without lifts?',
          answer:
            'Yes. Our frames fold flat and are carried up by hand without touching walls or ceilings.',
        },
        {
          question: 'How much notice do you need for a home Shukrana?',
          answer:
            '2 to 4 days is usually enough for a home setup, and next-day slots are often open.',
        },
      ],
    },
    'half-saree-decoration': {
      slug: 'half-saree-decoration',
      compact: {
        whatWeSetUp: [
          { label: 'Floral backdrop', detail: 'Fresh flower and drape backdrop for photos.' },
          { label: 'Seat for the girl', detail: 'Decorated chair or low seat.' },
          { label: 'Entrance flowers', detail: 'Flowers at the door or hall entry.' },
          { label: 'Stage flowers', detail: 'Flower bunches along the stage front.' },
          { label: 'Lighting', detail: 'Warm lights for indoor photos.' },
        ],
        packages: [
          {
            name: 'Home Half Saree Setup',
            priceLabel: 'From ₹5,000',
            inclusions: ['Floral backdrop', 'Decorated seat', 'Setup and teardown'],
          },
          {
            name: 'Hall Function',
            priceLabel: 'Custom quote on WhatsApp',
            inclusions: ['Stage backdrop', 'Entrance flowers', 'Stage-front flowers'],
          },
        ],
        bookingSteps: [
          'Send the date, venue and colours on WhatsApp.',
          'Pick the design and confirm the fixed quote on WhatsApp.',
          'We set up before the function and clear up after.',
        ],
      },
      title: 'Half Saree Function Decoration in Bangalore — From ₹5,000',
      description:
        'Half saree (langa voni) function decoration in Bangalore — fresh floral backdrops, seating and entrance for homes and halls. 4.9★ rated. Free site visit.',
      serviceType: 'Half saree function decoration',
      ogImage: SERVICE_IMAGES.haldi,
      eyebrow: 'Half saree function · Bangalore',
      headline: 'Half Saree Function Decoration in Bangalore',
      subheadline:
        'Fresh flower backdrops, a seat for the girl, and a welcoming entrance for half saree (langa voni) ceremonies at home or in a hall.',
      storyTitle: 'Planned around the ceremony, not a template',
      storyParagraphs: [
        'A half saree function is a family ceremony first, and the décor should make room for it. The girl sits at the centre with elders around her for the blessings, so we keep the floor clear and put the flowers behind and beside the seat, not in the way.',
        'At home, that usually means a marigold and jasmine backdrop with a low seat and a small entrance toran. In a hall, we add a stage, side stands and a photo corner. Send us a photo of the room and the guest count, and we will suggest what fits.',
      ],
      highlights: [
        {
          title: 'Fresh flower backdrop',
          description:
            'Marigold, jasmine and rose in traditional colours, or pastels if you prefer.',
        },
        {
          title: 'Seat for the girl',
          description: 'A decorated chair or low seat with space around it for the elders.',
        },
        {
          title: 'Entrance and toran',
          description: 'A floral toran or small arch at the door so guests know where to go.',
        },
        {
          title: 'Home or hall',
          description:
            'Freestanding frames at home, nothing nailed to walls. Full stage in a hall.',
        },
      ],
      gallery: [
        img('haldi', 2, 'Fresh marigold floral backdrop by We Decor in Bangalore'),
        img('engagement', 2, 'Floral stage and seating by We Decor in Bangalore'),
        img('haldi', 4, 'Traditional floral setup at a Bangalore home by We Decor'),
      ],
      trustSignals: ['Fresh flowers', 'Free site visit', '4.9★ · 82 Google reviews'],
      waPrefill:
        'Hi We Decor! I need half saree function decoration in Bangalore. Date: _____. Area: _____.',
      idealOccasions: [
        'Half saree / langa voni ceremony',
        'Ritu kala samskara',
        'Coming-of-age family functions',
      ],
      suitableVenues: [
        'Homes and apartments',
        'Community halls',
        'Kalyana mantapas',
        'Temple halls',
      ],
      faqs: [
        {
          question: 'How much does half saree function decoration cost in Bangalore?',
          answer:
            'Fresh floral setups start from ₹5,000 for a home backdrop and seat. Hall stages cost more because they are bigger and need more flowers. We give a fixed price after the free site visit.',
        },
        {
          question: 'Can you decorate at home without damaging the walls?',
          answer:
            'Yes. We use freestanding frames and stands, so nothing is nailed or taped to your walls. We also lay a sheet under the flowers if you want to protect the floor.',
        },
        {
          question: 'Do you use traditional colours or can it be pastel?',
          answer:
            'Either. Many families choose yellow and orange marigold with jasmine. Others prefer pink, peach or white. Tell us the colour of the half saree and we can match the flowers to it.',
        },
        {
          question: 'How early should we book?',
          answer:
            'For a home function, a few days is usually enough. For a hall function in a busy month, book one to two weeks ahead so the flowers and the date are confirmed.',
        },
      ],
    },
    'bridal-entry-decoration': {
      slug: 'bridal-entry-decoration',
      compact: {
        whatWeSetUp: [
          { label: 'Phoolon ki chadar', detail: 'Flower canopy carried over the bride.' },
          { label: 'Floral doli', detail: 'Doli covered in fresh flowers.' },
          { label: 'Aisle flowers', detail: 'Flower stands or petals along the walk.' },
          { label: 'Entry petals', detail: 'Petals for the entry moment.' },
          { label: 'Timing', detail: 'Planned with your entry time so it runs on schedule.' },
        ],
        packages: [
          {
            name: 'Phoolon ki Chadar',
            priceLabel: 'Custom quote on WhatsApp',
            inclusions: [
              'Fresh flower canopy',
              'Four poles with flowers',
              'Delivered to the venue',
            ],
          },
          {
            name: 'Doli and Aisle',
            priceLabel: 'Custom quote on WhatsApp',
            inclusions: ['Floral doli', 'Aisle flowers', 'Entry petals'],
          },
        ],
        bookingSteps: [
          'Send the date, venue and entry plan on WhatsApp.',
          'Pick the design and confirm the fixed quote on WhatsApp.',
          'We deliver and set up before the entry.',
        ],
      },
      title: 'Bridal Entry Decoration in Bangalore — From ₹5,000',
      description:
        'Bridal entry decoration in Bangalore — floral doli, phoolon ki chadar canopy and aisle flowers for weddings, nikah and receptions. 4.9★ rated. Free site visit.',
      serviceType: 'Bridal entry and doli decoration',
      ogImage: SERVICE_IMAGES.engagement,
      eyebrow: 'Bridal entry · Doli · Bangalore',
      headline: 'Bridal Entry & Doli Decoration in Bangalore',
      subheadline:
        'A floral doli, a phoolon ki chadar carried over the bride, and flowers along the aisle, planned so the entry looks good in photos and runs on time.',
      storyTitle: 'The walk from the door to the stage',
      storyParagraphs: [
        'The bridal entry is short, but it is one of the most photographed moments of the day. We plan it with you: where the bride starts, how long the aisle is, who carries the chadar or doli, and where the photographer stands.',
        'Options include a fresh flower phoolon ki chadar held by family members, a decorated doli, petal paths, and floral stands along the aisle. We bring everything to the venue and set it up before the guests arrive.',
      ],
      highlights: [
        {
          title: 'Phoolon ki chadar',
          description: 'A canopy of fresh flowers carried over the bride by family members.',
        },
        {
          title: 'Floral doli',
          description: 'A decorated doli for the bride’s entry or vidaai, sized for the venue.',
        },
        {
          title: 'Aisle flowers',
          description: 'Petal paths and floral stands that lead the eye to the stage.',
        },
        {
          title: 'Planned with your photographer',
          description: 'We agree the route and timing so the entry is captured properly.',
        },
      ],
      gallery: [
        img('wedding', 1, 'Wedding stage and floral décor by We Decor in Bangalore'),
        img('engagement', 3, 'Fresh flower arrangement by We Decor in Bangalore'),
        img('wedding', 2, 'Floral wedding setup by We Decor in Bangalore'),
      ],
      trustSignals: ['Fresh flowers', 'Free site visit', '4.9★ · 82 Google reviews'],
      waPrefill:
        'Hi We Decor! I need bridal entry / doli decoration in Bangalore. Date: _____. Venue: _____.',
      idealOccasions: [
        'Wedding bridal entry',
        'Nikah and walima entry',
        'Reception entry',
        'Vidaai',
      ],
      suitableVenues: ['Banquet halls', 'Function halls', 'Lawns', 'Hotels'],
      faqs: [
        {
          question: 'What is a phoolon ki chadar and do you provide it?',
          answer:
            'It is a sheet or canopy of fresh flowers held over the bride by four family members as she walks to the stage. Yes, we make it with fresh flowers and deliver it to the venue on the day.',
        },
        {
          question: 'How much does bridal entry decoration cost in Bangalore?',
          answer:
            'Floral work starts from ₹5,000. The final price depends on whether you want a chadar, a doli, aisle flowers or all three, and the flowers you choose. We confirm the price after a free site visit.',
        },
        {
          question: 'Can you add the bridal entry to our stage decoration?',
          answer:
            'Yes. Most families book it together with the stage, so the flowers and colours match. Mention it when you send your stage details.',
        },
        {
          question: 'Do you decorate the doli for vidaai as well?',
          answer:
            'Yes. Tell us the venue and how the doli will be carried, and we will size the decoration so it is easy to lift and still looks full in photos.',
        },
      ],
    },
    'flower-garlands-bouquets': {
      slug: 'flower-garlands-bouquets',
      compact: {
        whatWeSetUp: [
          { label: 'Varmala', detail: 'Fresh flower garlands for the couple.' },
          { label: 'Welcome garlands', detail: 'Garlands for guests and elders.' },
          { label: 'Car flowers', detail: 'Flowers for the wedding car.' },
          { label: 'Bouquets', detail: 'Bouquets for stage and gifting.' },
          { label: 'Made to order', detail: 'Made fresh for your date.' },
        ],
        packages: [
          {
            name: 'Varmala Pair',
            priceLabel: 'Custom quote on WhatsApp',
            inclusions: ['Two fresh garlands', 'Colours to match outfits', 'Delivered on the day'],
          },
          {
            name: 'Welcome Garlands & Bouquets',
            priceLabel: 'Custom quote on WhatsApp',
            inclusions: ['Guest garlands', 'Bouquets', 'Delivery to the venue'],
          },
        ],
        bookingSteps: [
          'Send the date, quantity and colours on WhatsApp.',
          'Confirm the design and fixed quote on WhatsApp.',
          'We deliver fresh on the day.',
        ],
      },
      title: 'Wedding Garlands & Bouquets in Bangalore — Varmala & Haar',
      description:
        'Fresh flower garlands and bouquets in Bangalore — wedding varmala, welcome haar, car flowers and bouquets for functions. Made to order. 4.9★ rated.',
      serviceType: 'Flower garlands and bouquets',
      ogImage: SERVICE_IMAGES.haldi,
      eyebrow: 'Garlands & bouquets · Bangalore',
      headline: 'Wedding Garlands & Flower Bouquets in Bangalore',
      subheadline:
        'Fresh varmala for the couple, welcome garlands for guests, and bouquets for stage and gifting, made to order for your date.',
      storyTitle: 'Made fresh for the day',
      storyParagraphs: [
        'Garlands and bouquets are made close to the event so the flowers stay fresh. Tell us how many you need, the colours, and the time of the function, and we will plan the making and delivery around it.',
        'You can order them on their own, or add them to a decoration booking so the varmala and bouquets match the stage flowers.',
      ],
      highlights: [
        {
          title: 'Wedding varmala',
          description:
            'Rose, carnation, orchid or jasmine garlands for the couple, in your colours.',
        },
        {
          title: 'Welcome garlands',
          description: 'Garlands for chief guests, elders and family at weddings and functions.',
        },
        {
          title: 'Bouquets',
          description: 'Hand-tied bouquets for the stage, guests of honour or gifting.',
        },
        {
          title: 'Matched to your décor',
          description: 'Order with a stage booking and we use the same flowers and colours.',
        },
      ],
      gallery: [
        img('engagement', 4, 'Fresh flower work by We Decor in Bangalore'),
        img('haldi', 6, 'Marigold and jasmine floral work by We Decor in Bangalore'),
        img('wedding', 3, 'Floral wedding décor by We Decor in Bangalore'),
      ],
      trustSignals: ['Made to order', 'Fresh flowers', '4.9★ · 82 Google reviews'],
      waPrefill:
        'Hi We Decor! I need flower garlands / bouquets in Bangalore. Quantity: _____. Date: _____.',
      idealOccasions: [
        'Weddings and nikah',
        'Engagements',
        'Receptions',
        'Pujas and housewarmings',
      ],
      faqs: [
        {
          question: 'Can I order only garlands or bouquets without decoration?',
          answer:
            'Yes. Send us the quantity, type, colours, date and delivery address on WhatsApp and we will reply with a price.',
        },
        {
          question: 'How far in advance should I order a wedding varmala?',
          answer:
            'A few days ahead is usually enough. For special flowers like orchids, or large quantities of welcome garlands, give us a week so we can source them.',
        },
        {
          question: 'Will the garlands stay fresh for the function?',
          answer:
            'We make them close to the event and deliver them on the day. Keep them in a cool place away from direct sun until the ceremony.',
        },
        {
          question: 'Can you match the varmala to the stage flowers?',
          answer:
            'Yes. If we are also decorating the stage, we use the same flowers and colours for the varmala and bouquets.',
        },
      ],
    },
  };
