import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { absoluteUrl, pageMetadata } from '@/lib/metadata';
import { CONTACT } from '@/lib/contact';
import SiteBreadcrumbs, { siteBreadcrumbsToSchemaItems } from '@/components/seo/SiteBreadcrumbs';
import CoreExploreLinks from '@/components/seo/CoreExploreLinks';
import SchemaScript from '@/components/seo/SchemaScript';
import TrackedPhoneLink from '@/components/analytics/TrackedPhoneLink';
import TrackedWhatsAppLink from '@/components/analytics/TrackedWhatsAppLink';
import LocationGallery from '@/components/LocationGallery';
import { workForService } from '@/app/(site)/_data/work-images';
import { diversifyWorkImages, workTiles } from '@/lib/work-tiles';
import { buildBlogPostingGraph, withBreadcrumb } from '@/lib/schema';
import { getAllBlogSlugs, getBlogPost, getRelatedPosts } from '@/lib/content/blog-posts';
import { PRICING_PACKAGES } from '@/lib/content/pricing-tiers';
import { RELATED_DECORATION_SERVICES } from '@/lib/seo/internal-links';

const INLINE_PATH_LABELS: Record<string, string> = {
  ...Object.fromEntries(RELATED_DECORATION_SERVICES.map((s) => [s.href, s.label.toLowerCase()])),
  '/locations': 'our Bangalore locations guide',
  '/services': 'all decoration services',
  '/pricing': 'decoration packages & pricing',
  '/contact': 'contact our team',
  '/gallery': 'our decoration gallery',
};

function renderParagraphWithLinks(text: string) {
  const parts = text.split(
    /(\/(?:services\/[a-z0-9-]+|locations|services|pricing|contact|gallery))\b/g
  );
  if (parts.length === 1) return text;
  return parts.map((part, idx) => {
    if (part.startsWith('/') && INLINE_PATH_LABELS[part]) {
      return (
        <Link
          key={idx}
          href={part}
          className="text-lux-gold-soft underline underline-offset-4 hover:text-lux-ivory transition-colors"
        >
          {INLINE_PATH_LABELS[part]}
        </Link>
      );
    }
    return part;
  });
}

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: 'Article Not Found' };

  return pageMetadata({
    path: `/blog/${slug}`,
    title: post.metaTitle ?? post.title,
    description: post.description,
    ogImage: post.featuredImage,
  });
}

function formatDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const relatedPosts = getRelatedPosts(slug);
  const url = absoluteUrl(`/blog/${slug}`);
  const wordCount = post.paragraphs.join(' ').split(/\s+/).filter(Boolean).length;
  const serviceSlug = post.relatedServiceHref.startsWith('/services/')
    ? post.relatedServiceHref.replace(/^\/services\//, '')
    : 'haldi-decoration';
  const blogGalleryItems = workTiles(diversifyWorkImages(workForService(serviceSlug)).slice(0, 6));
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Blog', href: '/blog' },
    { name: post.title, href: `/blog/${slug}` },
  ];

  return (
    <div className="lux-page" data-has-sticky-wa>
      <SchemaScript
        data={withBreadcrumb(
          buildBlogPostingGraph({
            title: post.title,
            description: post.description,
            url,
            image: post.featuredImage,
            datePublished: post.datePublished,
            dateModified: post.dateModified,
            wordCount,
            keywords: post.tags,
          }),
          siteBreadcrumbsToSchemaItems(crumbs)
        )}
      />
      <div className="lux-container pb-2">
        <SiteBreadcrumbs items={crumbs} />
      </div>

      <article>
        <header className="lux-section-tight pt-0 pb-10 md:pb-14 border-b border-white/[0.08]">
          <div className="lux-container lux-measure lux-measure-4xl">
            <p className="lux-eyebrow mb-5">Planning guide</p>
            <h1 className="lux-heading">{post.title}</h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-lux-muted">
              <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
              <span aria-hidden>·</span>
              <span>{post.readingTimeMinutes} min read</span>
              <span aria-hidden>·</span>
              <span>{post.authorName}</span>
              <span aria-hidden>·</span>
              <Link
                href={post.relatedServiceHref}
                className="text-lux-gold hover:underline underline-offset-4 font-medium"
              >
                {post.relatedServiceLabel} →
              </Link>
            </div>
            <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-sm">
              <Image
                src={post.featuredImage}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 896px"
                className="object-cover"
              />
            </div>
          </div>
        </header>

        <section
          className="lux-section-tight pt-12 md:pt-16 pb-12 md:pb-16 lux-section-alt border-b border-white/[0.08]"
          aria-label="Article body"
        >
          <div className="lux-container lux-measure lux-measure-4xl">
            <div className="space-y-7 text-[1.0625rem] md:text-lg text-lux-secondary font-light leading-[1.88]">
              {post.paragraphs.map((paragraph, index) => {
                const headingMatch = paragraph.match(/^([A-Z][^:.!?]{4,72}):\s+([\s\S]+)$/);
                if (headingMatch && index > 0) {
                  return (
                    <div key={index} className="pt-3">
                      <h2 className="font-display text-xl md:text-2xl text-lux-ivory mb-3">
                        {headingMatch[1]}
                      </h2>
                      <p>{renderParagraphWithLinks(headingMatch[2])}</p>
                    </div>
                  );
                }
                return <p key={index}>{renderParagraphWithLinks(paragraph)}</p>;
              })}
            </div>

            {blogGalleryItems.length > 0 ? (
              <div className="mt-14 pt-10 border-t border-white/[0.08]">
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
                  <div>
                    <p className="lux-eyebrow mb-2">Real event setups</p>
                    <h2 className="font-display text-2xl text-lux-ivory">
                      Recent {post.relatedServiceLabel} in Bangalore
                    </h2>
                  </div>
                  <Link
                    href={post.relatedServiceHref}
                    className="text-sm text-lux-gold hover:underline underline-offset-4 font-medium shrink-0"
                  >
                    View all {post.relatedServiceLabel} →
                  </Link>
                </div>
                <LocationGallery items={blogGalleryItems} source={`blog_gallery:${slug}`} />
              </div>
            ) : null}

            <aside
              className="mt-12 lux-surface p-6 md:p-8 border border-lux-gold/20"
              aria-label="Quick service and pricing summary"
            >
              <p className="lux-eyebrow mb-2">Bengaluru pricing &amp; availability</p>
              <h2 className="font-display text-xl text-lux-ivory mb-3">
                Planning {post.relatedServiceLabel.toLowerCase()} in Bangalore?
              </h2>
              <p className="text-sm md:text-base text-lux-muted leading-relaxed">
                We Decor Events styles homes, apartments, clubhouses, choultries, and banquet halls
                across all 50+ Bangalore neighbourhoods — wedding car decor from ₹2,500, birthday
                &amp; balloon setups from ₹3,000, and floral &amp; stage ceremonies from ₹5,000 with
                a free site visit.
              </p>
              <div className="mt-5 flex flex-wrap gap-4 text-sm">
                <Link
                  href={post.relatedServiceHref}
                  className="text-lux-gold hover:underline underline-offset-4 font-medium"
                >
                  Explore {post.relatedServiceLabel} →
                </Link>
                <Link
                  href="/pricing"
                  className="text-lux-ivory hover:text-lux-gold transition-colors"
                >
                  Compare all {PRICING_PACKAGES.length} package prices →
                </Link>
              </div>
            </aside>

            {post.tags.length > 0 ? (
              <ul className="mt-12 flex flex-wrap gap-2 list-none p-0 m-0" aria-label="Tags">
                {post.tags.map((tag) => (
                  <li
                    key={tag}
                    className="text-xs uppercase tracking-wide text-lux-muted border border-white/[0.12] px-3 py-1.5 rounded-sm"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>
      </article>

      <section className="lux-section bg-lux-bg border-b border-white/[0.06]">
        <div className="lux-container max-w-3xl text-center">
          <p className="lux-eyebrow mb-3">Plan your event</p>
          <h2 className="lux-heading-sm mb-4">Ready to bring these ideas to life?</h2>
          <p className="text-lux-muted leading-relaxed mb-10">
            Share your date, venue, and vision — we&apos;ll put together a personalised proposal for
            your celebration in Bengaluru.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <TrackedWhatsAppLink
              href={CONTACT.waUrl(
                `Hi We Decor! I read your article "${post.title}" and would like help with my event. Date: _____. Venue: _____.`
              )}
              source={`blog:${slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="lux-btn-primary"
            >
              WhatsApp for a quote
            </TrackedWhatsAppLink>
            <Link href={post.relatedServiceHref} className="lux-btn-secondary">
              {post.relatedServiceLabel}
            </Link>
          </div>
        </div>
      </section>

      {relatedPosts.length > 0 ? (
        <section
          className="lux-section-tight pt-12 md:pt-16 pb-12 md:pb-16 border-b border-white/[0.06]"
          aria-labelledby="related-posts-heading"
        >
          <div className="lux-container">
            <h2 id="related-posts-heading" className="lux-heading-sm mb-10 md:ml-[6%]">
              Related articles
            </h2>
            <ul className="grid gap-6 md:grid-cols-3 list-none p-0 m-0 max-w-5xl md:ml-[6%]">
              {relatedPosts.map((related) => (
                <li key={related.slug}>
                  <Link
                    href={`/blog/${related.slug}`}
                    className="group lux-editorial-card block p-6 h-full"
                  >
                    <time
                      dateTime={related.datePublished}
                      className="text-xs uppercase tracking-wide text-lux-muted"
                    >
                      {formatDate(related.datePublished)}
                    </time>
                    <h3 className="font-display text-lg text-lux-ivory mt-3 group-hover:text-lux-gold-soft transition-colors">
                      {related.title}
                    </h3>
                    <p className="text-sm text-lux-secondary mt-2 line-clamp-2">
                      {related.description}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <CoreExploreLinks
        context="content"
        showLocalities
        pageKey={`blog-${slug}`}
        heading="Explore more"
      />

      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden border-t border-white/[0.08] bg-lux-bg/95 backdrop-blur-md px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="grid grid-cols-2 gap-3">
          <TrackedPhoneLink
            href={`tel:${CONTACT.primary.phone}`}
            source={`blog_sticky_call:${slug}`}
            aria-label={`Call ${CONTACT.primary.display}`}
            className="lux-btn-secondary flex w-full items-center justify-center gap-2 px-3 py-3 text-center text-sm"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 shrink-0"
              aria-hidden="true"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            Call now
          </TrackedPhoneLink>
          <TrackedWhatsAppLink
            href={CONTACT.waUrl(
              `Hi We Decor! I'm looking for ${post.relatedServiceLabel} in Bangalore. Event date: _____. Area/Venue: _____.`
            )}
            source={`blog_sticky:${slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="lux-btn-primary flex w-full items-center justify-center px-3 py-3 text-center text-sm"
          >
            WhatsApp quote
          </TrackedWhatsAppLink>
        </div>
      </div>
    </div>
  );
}
