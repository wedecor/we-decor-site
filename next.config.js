/** @type {import('next').NextConfig} */
const path = require('path');

const isProd = process.env.NODE_ENV === 'production';
const csp = [
  "default-src 'self'",
  "img-src 'self' https: data: blob:",
  // Elfsight and jsDelivr were leftover after the reviews widget was removed.
  // unsafe-inline stays: Next App Router still emits inline bootstraps without a nonce pipeline.
  "script-src 'self' 'unsafe-inline' https://www.google-analytics.com https://www.googletagmanager.com https://browser.sentry-cdn.com https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline' https:",
  "connect-src 'self' https: wss:",
  "font-src 'self' https: data:",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
  "frame-src 'self' https://www.google.com https://challenges.cloudflare.com https://www.googletagmanager.com",
  "form-action 'self'",
  'upgrade-insecure-requests',
].join('; ');

const nextConfig = {
  // Fix dev/CSS when multiple lockfiles exist (parent dir vs project dir)
  outputFileTracingRoot: path.join(__dirname),
  reactStrictMode: true,
  trailingSlash: false,
  eslint: { ignoreDuringBuilds: false },
  typescript: { ignoreBuildErrors: false },
  images: {
    // Cloudinary resizes and picks the format. This loader never calls /_next/image.
    loader: 'custom',
    loaderFile: './lib/cloudinaryLoader.ts',
    // Next still builds the srcset from these widths and passes each one to the loader.
    // 2400 matches the banquet hero source so a phone 100svh crop can request the native frame.
    qualities: [65, 70, 72, 75, 80],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 2400],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      { protocol: 'https', hostname: 'res.cloudinary.com', pathname: '/dux3m2saz/**' },
    ],
  },
  experimental: {
    // Tree-shake icon / motion barrels when those packages are imported.
    optimizePackageImports: [
      'framer-motion',
      '@heroicons/react',
      'react-icons',
      '@headlessui/react',
    ],
  },
  webpack: (config, { isServer }) => {
    // Exclude scripts directory from webpack compilation
    config.resolve.alias = {
      ...config.resolve.alias,
      scripts: false,
    };

    return config;
  },
  pageExtensions: ['js', 'jsx', 'ts', 'tsx'],
  async redirects() {
    const redirects = [
      // Legacy regional cluster URLs (removed in 8ca5051) → /locations hub
      {
        source:
          '/areas/:zone(central-bangalore|east-bangalore|north-bangalore|south-bangalore|west-bangalore)',
        destination: '/locations',
        permanent: true,
      },
      {
        source:
          '/locations/:zone(central-bangalore|east-bangalore|north-bangalore|south-bangalore|west-bangalore)',
        destination: '/locations',
        permanent: true,
      },
      // Locality consolidation: /areas/* → /locations/* (301, query string preserved)
      {
        source: '/areas',
        destination: '/locations',
        permanent: true,
      },
      {
        source: '/areas/:slug',
        destination: '/locations/:slug',
        permanent: true,
      },
      // Legacy wedding & merged service slugs
      {
        source: '/services/wedding-decoration',
        destination: '/services/wedding-setup',
        permanent: true,
      },
      {
        source: '/services/roka-decoration',
        destination: '/services/baat-pakki-decoration',
        permanent: true,
      },
      {
        source: '/sentry-example-page',
        destination: '/',
        permanent: true,
      },
      // Force www
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'wedecorevents.com' }],
        destination: 'https://www.wedecorevents.com/:path*',
        permanent: true,
      },
      // Force prod domain (no vercel preview in index)
      {
        source: '/:path*',
        has: [{ type: 'host', value: '(.*)vercel\\.app' }],
        destination: 'https://www.wedecorevents.com/:path*',
        permanent: true,
      },
      {
        source: '/api/sitemap.xml',
        destination: '/sitemap.xml',
        permanent: true,
      },
      // Keyword cannibalization: consolidate duplicate service pages
      {
        source: '/services/birthday-home-decoration',
        destination: '/services/birthday-decoration',
        permanent: true,
      },
      {
        source: '/services/haldi-backdrop-decor',
        destination: '/services/haldi-decoration',
        permanent: true,
      },
      {
        source: '/services/wedding-stage-decor',
        destination: '/services/wedding-setup',
        permanent: true,
      },
      // Retired partner/referral verticals — We Decor does not deliver these in-house
      {
        source: '/services/catering',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/services/hair-stylists',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/services/makeup-artists',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/services/mehndi-artists',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/services/photographers',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/services/videographers',
        destination: '/services',
        permanent: true,
      },
      // Malformed concatenated legacy URLs seen in Search Console 404 report
      {
        source: '/locations/thyagarajanagar-Thyagarajanagar',
        destination: '/locations/thyagarajanagar',
        permanent: true,
      },
      {
        source: '/locations/whitefield-Whitefield',
        destination: '/locations/whitefield',
        permanent: true,
      },
      {
        source: '/locations/peenya-Peenya',
        destination: '/locations/peenya',
        permanent: true,
      },
      {
        source: '/faq-FAQ',
        destination: '/faq',
        permanent: true,
      },
      {
        source: '/reviews-Reviews',
        destination: '/reviews',
        permanent: true,
      },
      {
        source: '/locations-Locations',
        destination: '/locations',
        permanent: true,
      },
      {
        source: '/&',
        destination: '/',
        permanent: true,
      },
      // Consolidate duplicate cost-guide blog slugs into authoritative posts
      {
        source: '/blog/haldi-mehndi-decoration-cost-bangalore',
        destination: '/blog/haldi-decoration-cost-bangalore',
        permanent: true,
      },
      {
        source: '/blog/birthday-balloon-decoration-cost-bangalore',
        destination: '/blog/birthday-decoration-ideas-home-bangalore',
        permanent: true,
      },
      {
        source: '/blog/wedding-car-decoration-cost-bangalore',
        destination: '/blog/bridal-room-first-night-car-decoration-cost-bangalore',
        permanent: true,
      },
      // Legacy Google Business Profile product landing page URLs → canonical service pages
      {
        source: '/haldi-mehndi-decorations',
        destination: '/services/haldi-decoration',
        permanent: true,
      },
      {
        source: '/wedding-decorations',
        destination: '/services/wedding-setup',
        permanent: true,
      },
      {
        source: '/birthday-decorations',
        destination: '/services/birthday-decoration',
        permanent: true,
      },
      {
        source: '/engagement-decorations',
        destination: '/services/engagement-decoration',
        permanent: true,
      },
      {
        source: '/baby-shower-decorations',
        destination: '/services/baby-shower-decoration',
        permanent: true,
      },
      {
        source: '/bridal-room-decorations',
        destination: '/services/room-decoration',
        permanent: true,
      },
      {
        source: '/proposal-decorations',
        destination: '/services/proposal-decoration',
        permanent: true,
      },
      {
        source: '/nikah-decorations',
        destination: '/services/nikah-decoration',
        permanent: true,
      },
      {
        source: '/car-decorations',
        destination: '/services/car-decoration',
        permanent: true,
      },
      {
        source: '/naming-ceremony-decorations',
        destination: '/services/naming-ceremony-decoration',
        permanent: true,
      },
      {
        source: '/housewarming-decorations',
        destination: '/services/housewarming-decoration',
        permanent: true,
      },
      // Malformed Wedeazzy directory backlink (concatenated street address "Royal Manor")
      {
        source: '/Royal',
        destination: '/',
        permanent: true,
      },
      // Common /services/haldi-mehendi-decoration alias -> canonical /services/haldi-decoration
      {
        source: '/services/haldi-mehendi-decoration',
        destination: '/services/haldi-decoration',
        permanent: true,
      },
    ];

    // Add redirects for mixed routing cleanup
    if (process.env.NODE_ENV === 'production') {
      redirects.push(
        // Redirect old pages to new App Router pages
        {
          source: '/pages/:path*',
          destination: '/:path*',
          permanent: true,
        }
      );
    }

    return redirects;
  },
  async headers() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: '(.*)vercel\\.app' }],
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/(.*)',
        headers: [
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value:
              'geolocation=(), camera=(), microphone=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=()',
          },
          { key: 'X-Frame-Options', value: 'DENY' },
          {
            key: isProd ? 'Content-Security-Policy' : 'Content-Security-Policy-Report-Only',
            value: csp,
          },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // HSTS only in production
          ...(isProd
            ? [
                {
                  key: 'Strict-Transport-Security',
                  value: 'max-age=31536000; includeSubDomains; preload',
                },
              ]
            : []),
        ],
      },
      {
        source: '/(sitemap\\.xml|api/sitemap\\.xml)',
        headers: [
          { key: 'Cache-Control', value: 'public, s-maxage=3600, stale-while-revalidate=86400' },
        ],
      },
      {
        source: '/',
        headers: [
          {
            key: 'Link',
            value:
              '</llms.txt>; rel="describedby"; type="text/plain", </sitemap.xml>; rel="sitemap"; type="application/xml"',
          },
        ],
      },
      {
        source: '/robots.txt',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=3600' }],
      },
      /*
       * There was a `/services/:path*` rule here with
       * `max-age=31536000, immutable`. It was meant for the WebP files under
       * that path, but `source` matches the whole route — so every service
       * page was served as text/html telling browsers and Google to cache it
       * for a year and never revalidate. Title and copy changes to those 16
       * pages could not reach anyone who had already loaded one.
       *
       * Deleted rather than narrowed: the `/:path*.webp` rule below already
       * covers WebP anywhere, including under /services/. Verified live —
       * / and /locations/* correctly sent max-age=0, must-revalidate, while
       * /services and /services/birthday-decoration sent the immutable year.
       *
       * Never scope a long-cache header to a route prefix. Match the file
       * extension, or Next applies it to the HTML document too.
       */
      {
        source: '/:path*.webp',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/og-banner.jpg',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        // Brand lockups are content-stable; the filenames change when the art does.
        source: '/brand/:path*.png',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

const { withSentryConfig } = require('@sentry/nextjs');

// Sentry webpack wrapping can break dev client chunks (e.g. next/link). Use in production only.
const sentryOptions = {
  // For all available options, see:
  // https://www.npmjs.com/package/@sentry/webpack-plugin#options

  org: 'we-decor',
  project: 'javascript-nextjs',

  // Only print logs for uploading source maps in CI
  silent: !process.env.CI,

  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

  // Upload a larger set of source maps for prettier stack traces (increases build time)
  widenClientFileUpload: true,

  // Route browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers.
  // This can increase your server load as well as your hosting bill.
  // Note: Check that the configured route will not match with your Next.js middleware, otherwise reporting of client-
  // side errors will fail.
  tunnelRoute: '/monitoring',

  // Automatically tree-shake Sentry logger statements and enable Vercel Cron Monitors
  webpack: {
    treeshake: {
      removeDebugLogging: true,
    },
    automaticVercelMonitors: true,
  },
};

module.exports =
  process.env.NODE_ENV === 'production' ? withSentryConfig(nextConfig, sentryOptions) : nextConfig;
