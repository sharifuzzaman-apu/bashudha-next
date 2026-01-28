import React from 'react';

interface AddToCartButtonProps {
  label?: string;
  price?: number;
  onClick: () => void;
  className?: string;
}

export function AddToCartButton({
  label = 'ব্যাগ',
  price,
  onClick,
  className = '',
}: AddToCartButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full rounded-lg bg-bashudha-gold py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-bashudha-emerald shadow-xl transition-transform hover:scale-105 active:scale-95 ${className}`}
    >
      {label} {price && `— ৳${price}`}
    </button>
  );
}
