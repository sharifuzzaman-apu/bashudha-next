import { useMemo } from 'react';
import type { Product } from '@/src/lib/type';
import { PRODUCTS } from '@/src/lib/contants';

export function useProducts() {
  const ladiesProducts = useMemo(
    () => PRODUCTS.filter((product) => product.category === 'নারী'),
    [],
  );

  const kidsProducts = useMemo(
    () => PRODUCTS.filter((product) => product.category === 'শিশু'),
    [],
  );

  const newArrivals = useMemo(
    () => PRODUCTS.filter((product) => product.category === 'নতুন সংগ্রহ'),
    [],
  );

  return {
    allProducts: PRODUCTS,
    ladiesProducts,
    kidsProducts,
    newArrivals,
  };
}
