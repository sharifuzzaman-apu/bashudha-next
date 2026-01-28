import { useMemo } from 'react';
import type { Review } from '@/src/lib/type';
import { REVIEWS } from '@/src/lib/contants';

export function useReviews() {
  const reviews = useMemo(() => REVIEWS, []);

  return {
    reviews,
    reviewCount: reviews.length,
  };
}
