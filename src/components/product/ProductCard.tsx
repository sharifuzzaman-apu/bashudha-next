import React from 'react';
import type { Product } from '@/src/lib/type';
import { AddToCartButton } from './AddToCartButton';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  variant?: 'grid' | 'carousel';
}

export function ProductCard({
  product,
  onAddToCart,
  variant = 'grid',
}: ProductCardProps) {
  if (variant === 'carousel') {
    return (
      <div className="carousel-item group w-[140px] flex-shrink-0 px-2 py-4 md:w-[200px]">
        <div className="luxury-border relative aspect-[3/4.5] overflow-hidden rounded-[1.5rem] transition-all duration-[1000ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
          <div className="absolute inset-0 z-0 bg-bashudha-gold/0 transition-colors duration-[1000ms] group-hover:bg-bashudha-gold/5" />
          <div className="absolute inset-0 z-20 rounded-[1.5rem] border border-white/5 transition-all duration-700 group-hover:border-white/20" />
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover opacity-70 transition-all duration-[12000ms] ease-out group-hover:scale-110 group-hover:opacity-100 group-hover:grayscale-0 grayscale-[10%]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bashudha-emerald/90 opacity-80 transition-opacity duration-700 group-hover:opacity-60" />
          <div className="absolute top-3 left-3 z-30 flex items-center space-x-1.5 opacity-60 transition-opacity group-hover:opacity-100">
            <div className="h-1 w-1 rounded-full bg-bashudha-gold" />
            <span className="text-[8px] font-black uppercase tracking-[0.2em] text-white/50">
              Bashudha
            </span>
          </div>
          <div className="absolute inset-x-2.5 bottom-2.5 z-30">
            <div className="silk-glass translate-y-1 space-y-1.5 rounded-[1rem] border border-white/10 p-2 transition-all duration-700 ease-out group-hover:translate-y-0">
              <div className="space-y-0.5">
                <h4 className="truncate text-[11px] font-bold tracking-tight text-white opacity-70 transition-opacity group-hover:opacity-100">
                  {product.name}
                </h4>
                <p className="font-serif text-sm italic text-bashudha-gold">
                  ৳{product.price}
                </p>
              </div>
              <button
                onClick={() => onAddToCart(product)}
                className="w-full rounded-md border border-white/10 bg-white/5 py-1 text-[9px] font-black uppercase tracking-[0.2em] text-white transition-all duration-500 hover:border-transparent hover:bg-bashudha-gold hover:text-bashudha-emerald"
              >
                ব্যাগ
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative">
      <div className="luxury-border silk-glass aspect-[4/5] overflow-hidden rounded-[1rem] shadow-lg transition-all duration-[1000ms] group-hover:-translate-y-2">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full scale-105 object-cover opacity-80 transition-all duration-[1000ms] group-hover:scale-100 group-hover:opacity-100"
        />
        <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100">
          <AddToCartButton
            label="ব্যাগ"
            price={product.price}
            onClick={() => onAddToCart(product)}
          />
        </div>
      </div>
      <div className="mt-4 text-center">
        <h3 className="text-base font-serif font-bold tracking-tight text-white">
          {product.name}
        </h3>
        <p className="mt-0.5 text-[9px] font-black uppercase tracking-[0.3em] text-white/30">
          Maison Bashudha
        </p>
      </div>
    </div>
  );
}
