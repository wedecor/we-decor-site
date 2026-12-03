import Link from 'next/link';
import { getGoogleReviews, getGoogleReviewsUrl } from '@/utils/googleReviews';
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '@/lib/local-seo/constants';
import { VERIFIED_GOOGLE_REVIEWS } from '@/lib/content/verified-reviews';
import Stars from '@/components/reviews/Stars';
import FadeIn from '@/components/lux/FadeIn';

/**
 * Live Google reviews on the homepage, falling back to verbatim verified
 * Google reviews if the Places API is unreachable at build or runtime.
 */
export default async function HomeTestimonials() {
  const googleReviewsUrl = getGoogleReviewsUrl();
  const data = await getGoogleReviews();

  const useLive = Boolean(data && data.reviews.length > 0);
  const rating = useLive && data ? data.rating : GOOGLE_RATING;
  const total = useLive && data ? data.total : GOOGLE_REVIEW_COUNT;
  const featured =
    useLive && data
      ? data.reviews.slice(0, 3).map((r) => ({
          author: r.author,
          rating: r.rating,
          text: r.text,
          subtitle: `Google review · ${r.relativeTime}`,
        }))
      : VERIFIED_GOOGLE_REVIEWS.slice(0, 3).map((r) => ({
          author: r.author,
          rating: r.rating,
          text: r.text,
          subtitle: r.dateLabel,
        }));

  return (
    <section className="lux-section bg-lux-surface" aria-labelledby="home-reviews-heading">
      <div className="lux-container">
        <FadeIn>
          <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
            <p className="lux-eyebrow mb-3">What families say</p>
            <h2 id="home-reviews-heading" className="lux-heading-sm">
              {rating.toFixed(1)} out of 5 on Google
            </h2>
            <div className="mt-5 flex flex-col items-center gap-2">
              <Stars rating={rating} size="md" />
              <p className="text-sm text-lux-secondary">
                From {total} {total === 1 ? 'review' : 'reviews'} across Bengaluru
              </p>
            </div>
          </div>
        </FadeIn>

        {/*
          Was three boxed panels, each with a circular avatar holding the first
          letter of a name printed directly beside it — decoration carrying no
          information, and aria-hidden by its own admission.

          Now the quotes sit on the page separated by hairline rules. Nothing
          competes with the words, which are the only thing of value here.
        */}
        <ul className="list-none p-0 m-0 divide-y divide-white/[0.08] border-y border-white/[0.08] md:grid md:grid-cols-3 md:divide-y-0 md:divide-x md:border-y-0 md:border-t">
          {featured.map((review, index) => (
            <li key={review.author}>
              <FadeIn delay={index * 0.05}>
                <figure className="h-full flex flex-col py-10 md:py-12 md:px-8 lg:px-10">
                  <Stars rating={review.rating} className="mb-6" />
                  <blockquote className="text-[1.0625rem] text-lux-secondary font-light leading-[1.85] flex-1 line-clamp-6">
                    {review.text}
                  </blockquote>
                  <figcaption className="mt-8 min-w-0">
                    <span className="block text-sm text-lux-ivory truncate">{review.author}</span>
                    <span className="block text-xs text-lux-text-muted mt-1 tracking-wide">
                      {review.subtitle}
                    </span>
                  </figcaption>
                </figure>
              </FadeIn>
            </li>
          ))}
        </ul>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
          <Link href="/reviews" className="lux-btn-secondary text-sm">
            All reviews
          </Link>
          <a
            href={googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="lux-btn-secondary text-sm"
          >
            See us on Google →
          </a>
        </div>
      </div>
    </section>
  );
}
