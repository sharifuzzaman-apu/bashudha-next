'use client';

import type { Product } from '@/src/lib/type';
import { ProductSection } from './ProductSection';

interface LadiesSectionProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

export function LadiesSection({ products, onAddToCart }: LadiesSectionProps) {
  return (
    <ProductSection
      id="ladies"
      label="Signature 2025"
      title="নারী"
      description="সৌন্দর্য যখন শিল্পের রূপ নেয়। প্রতিটি পোশাক আপনার আভিজাত্যের আধুনিক বহিঃপ্রকাশ।"
      buttonText="ক্যাটালগ দেখুন"
      products={products}
      onAddToCart={onAddToCart}
      sidebarPosition="left"
      gridColumns={3}
    />
  );
}
