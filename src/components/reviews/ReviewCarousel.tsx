'use client';

import type { Review } from '@/src/lib/type';
import { ReviewCard } from './ReviewCard';
import { useAutoScroll } from '../hooks/useAutoScroll';
import { useState } from 'react';

interface ReviewCarouselProps {
  reviews: Review[];
}

export function ReviewCarousel({ reviews }: ReviewCarouselProps) {
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useAutoScroll(isHovered, 1);

  return (
    <div className="relative w-full overflow-hidden">
      <div
        ref={containerRef}
        className="no-scrollbar flex gap-6 overflow-x-auto px-6 py-6"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {[...reviews, ...reviews, ...reviews].map((review, idx) => (
          <ReviewCard key={`${review.id}-${idx}`} review={review} />
        ))}
      </div>
    </div>
  );
}
