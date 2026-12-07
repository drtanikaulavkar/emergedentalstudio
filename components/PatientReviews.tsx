import {ArrowUpRight, PenLine, Star} from "lucide-react";
import {SectionHeader} from "@/components/SectionHeader";
import type {SiteSettings} from "@/lib/siteData";

const MAX_STARS = 5;

function clampRating(rating: number) {
  if (!Number.isFinite(rating)) return MAX_STARS;
  return Math.min(MAX_STARS, Math.max(0, Math.round(rating)));
}

function Stars({rating}: {rating: number}) {
  const filled = clampRating(rating);
  return (
    <span className="review-stars" role="img" aria-label={`Rated ${filled} out of ${MAX_STARS}`}>
      {Array.from({length: MAX_STARS}, (_, index) => (
        <Star key={index} aria-hidden="true" data-filled={index < filled ? "true" : "false"} />
      ))}
    </span>
  );
}

export function PatientReviews({settings}: {settings: SiteSettings}) {
  const {testimonials, googleReviews} = settings;
  const hasSummary = Boolean(googleReviews.rating && googleReviews.reviewCount);

  return (
    <section className="section reviews-section homepage-deferred-section" aria-labelledby="patient-reviews-heading">
      <div className="container">
        <SectionHeader title="Patient Reviews" headingId="patient-reviews-heading" />

        {hasSummary ? (
          <p className="reviews-summary">
            <strong className="reviews-summary-number">{googleReviews.rating?.toFixed(1)}</strong>
            <Stars rating={googleReviews.rating ?? MAX_STARS} />
            <span>from {googleReviews.reviewCount} Google reviews</span>
          </p>
        ) : null}

        {testimonials.length ? (
          <ul className="review-grid" role="list">
            {testimonials.map((review) => (
              <li key={`${review.name}-${review.quote.slice(0, 24)}`}>
                <figure className="review-card">
                  <Stars rating={review.rating} />
                  <blockquote>
                    <p>{review.quote}</p>
                  </blockquote>
                  <figcaption>{review.name}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="reviews-actions">
          <a className="button" href={googleReviews.url} target="_blank" rel="noreferrer">
            Read all reviews on Google
            <ArrowUpRight aria-hidden="true" />
          </a>
          {googleReviews.writeReviewUrl ? (
            <a className="button ghost" href={googleReviews.writeReviewUrl} target="_blank" rel="noreferrer">
              <PenLine aria-hidden="true" />
              Leave us a review
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
