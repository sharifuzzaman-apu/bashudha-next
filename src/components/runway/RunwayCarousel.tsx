'use client';

import { useState } from 'react';
import type { Product } from '@/src/lib/type';
import { ProductCard } from '../product/ProductCard';
import { useAutoScroll } from '../hooks/useAutoScroll';

interface RunwayCarouselProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

export function RunwayCarousel({ products, onAddToCart }: RunwayCarouselProps) {
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useAutoScroll(isHovered, 0.5);

  return (
    <div className="relative w-full overflow-hidden">
      <div
        ref={containerRef}
        className="no-scrollbar flex gap-2 overflow-x-auto px-4"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {[...products, ...products, ...products].map((product, idx) => (
          <ProductCard
            key={`${product.id}-${idx}`}
            product={product}
            onAddToCart={onAddToCart}
            variant="carousel"
          />
        ))}
      </div>
    </div>
  );
}
