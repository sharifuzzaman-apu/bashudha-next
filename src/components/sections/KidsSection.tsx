'use client';

import type { Product } from '@/src/lib/type';
import { ProductSection } from './ProductSection';

interface KidsSectionProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

export function KidsSection({ products, onAddToCart }: KidsSectionProps) {
  return (
    <ProductSection
      id="kids"
      label="Tiny Treasures"
      title="শিশু"
      description="কোমল স্পর্শ আর প্রাণবন্ত রঙে রাঙিয়ে দিন আপনার প্রিয় সোনামণির প্রতিটি মুহূর্ত।"
      buttonText="সব দেখুন"
      products={products}
      onAddToCart={onAddToCart}
      sidebarPosition="right"
      gridColumns={3}
    />
  );
}
