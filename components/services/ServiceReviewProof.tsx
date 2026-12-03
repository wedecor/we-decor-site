import Stars from '@/components/reviews/Stars';
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '@/lib/local-seo/constants';
import { getReviewsForService } from '@/lib/content/verified-reviews';
import { getGoogleReviewsUrl } from '@/utils/googleReviews';

/**
 * Renders 1-2 verified Google reviews matched to priority service pages right above the CTA.
 */
export default function ServiceReviewProof({ slug }: { slug: string }) {
  const reviews = getReviewsForService(slug);
  if (reviews.length === 0) {
    return null;
  }

  const googleReviewsUrl = getGoogleReviewsUrl();

  return (
    <section className="lux-section bg-lux-bg border-t border-white/[0.06]">
      <div className="lux-container max-w-4xl">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-7">
          <div>
            <p className="lux-eyebrow mb-2">Verified client feedback</p>
            <h2 className="lux-heading-sm">
              {GOOGLE_RATING.toFixed(1)}★ across {GOOGLE_REVIEW_COUNT} Google reviews
            </h2>
          </div>
          <a
            href={googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-lux-gold hover:underline underline-offset-4"
          >
            Read all reviews on Google →
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((review) => (
            <figure key={review.author} className="lux-panel p-6 flex flex-col">
              <Stars rating={review.rating} className="mb-4" />
              <blockquote className="text-sm md:text-base text-lux-secondary leading-relaxed flex-1">
                {review.text}
              </blockquote>
              <figcaption className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs text-lux-muted">
                <span className="text-sm text-lux-ivory font-medium">{review.author}</span>
                <span>{review.dateLabel}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
