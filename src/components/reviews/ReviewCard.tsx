import type { Review } from '@/src/lib/type';
import { RatingStars } from './RatingStars';

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="group flex w-[180px] flex-shrink-0 flex-col justify-between space-y-4 rounded-[1.2rem] border border-white/5 bg-white/[0.01] p-5 backdrop-blur-3xl transition-all duration-700 hover:border-bashudha-gold/20 md:w-[240px]">
      <RatingStars rating={review.rating} />
      <p className="font-serif text-sm italic leading-relaxed text-white/30 transition-colors duration-700 group-hover:text-white/70">
        "{review.comment}"
      </p>
      <div className="border-t border-white/5 pt-2">
        <h4 className="text-[12px] font-bold text-white transition-colors group-hover:text-white">
          {review.name}
        </h4>
        <span className="mt-0.5 block text-[9px] font-black uppercase tracking-[0.1em] text-white/10 transition-colors group-hover:text-white/30">
          {review.location}
        </span>
      </div>
    </div>
  );
}
