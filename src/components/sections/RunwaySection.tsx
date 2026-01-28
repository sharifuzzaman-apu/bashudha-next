'use client';

import { useState } from 'react';
import type { Product } from '@/src/lib/type';
import { RunwayCarousel } from '../runway/RunwayCarousel';
import { Section } from '../layout/Section';
import { AutoScrollCarousel } from '../effects/AutoScrollCarousel';

interface RunwaySectionProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

export function RunwaySection({ products, onAddToCart }: RunwaySectionProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Section id="collection" fullWidth withBorder className="pt-8">
      <div className="flex w-full flex-col justify-center bg-transparent py-4">
        <div className="relative z-10 mb-2 px-10">
          <div className="flex items-center space-x-2">
            <div className="h-0.5 w-0.5 animate-pulse rounded-full bg-bashudha-gold" />
            <div className="space-y-0">
              <span className="block text-[8px] font-black uppercase tracking-[0.4em] text-bashudha-gold/40">
                Atelier Premiere
              </span>
              <h2 className="text-xl font-serif font-bold tracking-tighter text-white">
                রানওয়ে সংগ্রহ
              </h2>
            </div>
          </div>
        </div>
        <AutoScrollCarousel speed={1}>
          <RunwayCarousel products={products} onAddToCart={onAddToCart} />
        </AutoScrollCarousel>
      </div>
    </Section>
  );
}
