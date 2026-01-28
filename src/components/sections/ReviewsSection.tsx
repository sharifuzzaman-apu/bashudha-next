'use client';

import type { Review } from '@/src/lib/type';
import { Section } from '../layout/Section';
import { ReviewCarousel } from '../reviews/ReviewCarousel';

interface ReviewsSectionProps {
  reviews: Review[];
}

export function ReviewsSection({ reviews }: ReviewsSectionProps) {
  return (
    <Section className="pt-12" fullWidth withBorder>
      <div className="flex w-full flex-col justify-center bg-transparent py-8">
        <div className="mb-4 flex items-center justify-center px-10">
          <div className="space-y-1 text-center">
            <span className="block text-[9px] font-black uppercase tracking-[0.8em] text-bashudha-gold/30">
              Client Voices
            </span>
            <h2 className="text-3xl font-serif font-bold tracking-tighter text-white">
              কথা ও ভালোবাসা
            </h2>
          </div>
        </div>
        <ReviewCarousel reviews={reviews} />
      </div>
    </Section>
  );
}
