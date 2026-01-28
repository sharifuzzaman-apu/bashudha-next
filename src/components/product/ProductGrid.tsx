import React from 'react';
import type { Product } from '@/src/lib/type';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  columns?: number;
}

export function ProductGrid({
  products,
  onAddToCart,
  columns = 3,
}: ProductGridProps) {
  const gridColsClass =
    {
      2: 'md:grid-cols-2',
      3: 'md:grid-cols-3',
      4: 'md:grid-cols-4',
    }[columns] || 'md:grid-cols-3';

  return (
    <div className={`grid grid-cols-2 gap-x-8 gap-y-12 ${gridColsClass}`}>
      {products.map((product) => (
        <div key={product.id} className="section-fade">
          <ProductCard product={product} onAddToCart={onAddToCart} />
        </div>
      ))}
    </div>
  );
}
