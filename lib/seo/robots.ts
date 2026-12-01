import type { MetadataRoute } from 'next';
import { SITE_URL, isPreview } from '@/lib/site';

export const CONTENT_SIGNAL_LINE = 'Content-Signal: search=yes, ai-input=yes, ai-train=yes';

/**
 * Single source of truth for robots.txt.
 * Preview deployments: disallow all crawlers.
 */
export default function robots(): MetadataRoute.Robots {
  const base = SITE_URL.replace(/\/+$/, '');

  if (isPreview) {
    return {
      rules: { userAgent: '*', disallow: '/' },
    };
  }

  const disallowPaths = ['/api/', '/admin/', '/private/'];
  const aiBots = [
    'OAI-SearchBot',
    'ChatGPT-User',
    'GPTBot',
    'PerplexityBot',
    'ClaudeBot',
    'anthropic-ai',
    'Google-Extended',
    'Applebot-Extended',
  ];

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // Do not disallow /_next/ — that also blocks /_next/image (optimized
        // photos for Google Images) and /_next/static (JS/CSS Googlebot renders).
        disallow: disallowPaths,
      },
      ...aiBots.map((bot) => ({
        userAgent: bot,
        allow: '/',
        disallow: disallowPaths,
      })),
    ],
    // Page sitemap plus the image sitemap (app/image-sitemap/route.ts), which
    // lists real event photos per page for Google Images.
    sitemap: [`${base}/sitemap.xml`, `${base}/image-sitemap`],
    host: base,
  };
}

export function renderRobotsTxt(): string {
  const data = robots();
  const rules = Array.isArray(data.rules) ? data.rules : [data.rules];

  const blocks = rules.map((rule) => {
    const agents = Array.isArray(rule.userAgent) ? rule.userAgent : [rule.userAgent ?? '*'];
    const lines: string[] = [];
    for (const agent of agents) {
      lines.push(`User-Agent: ${agent}`);
    }
    if (agents.includes('*') && !isPreview) {
      lines.push(CONTENT_SIGNAL_LINE);
    }
    const allows = rule.allow ? (Array.isArray(rule.allow) ? rule.allow : [rule.allow]) : [];
    for (const allow of allows) {
      lines.push(`Allow: ${allow}`);
    }
    const disallows = rule.disallow
      ? Array.isArray(rule.disallow)
        ? rule.disallow
        : [rule.disallow]
      : [];
    for (const disallow of disallows) {
      lines.push(`Disallow: ${disallow}`);
    }
    return lines.join('\n');
  });

  const footer: string[] = [];
  if (data.host) {
    footer.push(`Host: ${data.host}`);
  }
  if (data.sitemap) {
    const sitemaps = Array.isArray(data.sitemap) ? data.sitemap : [data.sitemap];
    for (const sm of sitemaps) {
      footer.push(`Sitemap: ${sm}`);
    }
  }

  return `${blocks.join('\n\n')}${footer.length ? `\n\n${footer.join('\n')}` : ''}\n`;
}
