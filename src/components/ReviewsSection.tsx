import { Icon } from "./ui/Icon.tsx";
import { REVIEWS } from "../data/content.ts";

function StarRating() {
  return (
    <div className="flex gap-1 text-primary" aria-label="Rated 5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Icon key={i} name="star" size={14} />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="w-full scroll-mt-20 bg-foreground px-6 py-14 md:px-16 md:py-20"
    >
      <div className="mb-12 text-center md:mb-14">
        <p className="mb-2 font-body text-sm font-medium text-primary">
          From our families
        </p>
        <h2 className="font-headings text-4xl font-bold text-dark-foreground">
          What People Say
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {REVIEWS.map((review) => (
          <figure
            key={review.author}
            className="flex flex-col gap-4 rounded-xl bg-background p-7"
          >
            <StarRating />
            <blockquote className="font-body text-sm leading-relaxed text-foreground">
              &ldquo;{review.quote}&rdquo;
            </blockquote>
            <figcaption className="flex items-center gap-3 border-t border-border pt-2">
              <img
                src={review.avatar}
                alt=""
                loading="lazy"
                className="h-10 w-10 rounded-full object-cover"
              />
              <span className="font-headings text-sm font-bold text-foreground">
                {review.author}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
