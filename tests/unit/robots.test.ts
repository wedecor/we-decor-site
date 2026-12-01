import { describe, expect, it } from 'vitest';
import robots, { CONTENT_SIGNAL_LINE, renderRobotsTxt } from '@/lib/seo/robots';
import { SITE_URL } from '@/lib/site';

describe('robots.txt', () => {
  const result = robots();
  const base = SITE_URL.replace(/\/+$/, '');

  it('advertises both the page sitemap and the image sitemap', () => {
    const sitemaps = ([] as string[]).concat(result.sitemap ?? []);
    expect(sitemaps).toContain(`${base}/sitemap.xml`);
    expect(sitemaps).toContain(`${base}/image-sitemap`);
  });

  it('does not block the image optimiser or the image sitemap', () => {
    const rules = ([] as NonNullable<typeof result.rules>[]).concat(result.rules ?? []).flat();
    const disallow = rules.flatMap((r) => ([] as string[]).concat(r.disallow ?? []));
    expect(disallow).not.toContain('/');
    expect(disallow.some((d) => '/_next/image'.startsWith(d))).toBe(false);
    expect(disallow.some((d) => '/image-sitemap'.startsWith(d))).toBe(false);
  });

  it('explicitly allows major AI search crawlers (ChatGPT, Perplexity, Claude, Gemini)', () => {
    const rules = ([] as NonNullable<typeof result.rules>[]).concat(result.rules ?? []).flat();
    const agents = rules.flatMap((r) => ([] as string[]).concat(r.userAgent ?? []));
    expect(agents).toContain('OAI-SearchBot');
    expect(agents).toContain('ChatGPT-User');
    expect(agents).toContain('PerplexityBot');
    expect(agents).toContain('ClaudeBot');
    expect(agents).toContain('Google-Extended');
  });

  it('includes Content-Signal under the User-Agent: * group', () => {
    const txt = renderRobotsTxt();
    expect(txt).toContain(`User-Agent: *\n${CONTENT_SIGNAL_LINE}`);
  });
});
