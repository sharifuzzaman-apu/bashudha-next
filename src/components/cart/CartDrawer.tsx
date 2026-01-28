'use client';

import React from 'react';
import type { CartItem as CartItemType } from '@/src/lib/type';
import { CartItem } from './CartItem';
import { CartSummary } from './CartSummary';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItemType[];
  total: number;
  onClose: () => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  total,
  onClose,
  onUpdateQuantity,
  onRemove,
  onCheckout,
}: CartDrawerProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex justify-end">
      <div
        className="absolute inset-0 bg-bashudha-emerald/40 backdrop-blur-xl"
        onClick={onClose}
      />
      <div className="animate-slide-in-right luxury-border silk-glass relative h-full w-full max-w-sm overflow-hidden border-l border-white/5 bg-black/80 backdrop-blur-3xl shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/5 p-8 flex-shrink-0">
          <div className="space-y-1">
            <span className="block text-[10px] font-bold uppercase tracking-[0.4em] text-bashudha-gold">
              Checkout
            </span>
            <h2 className="text-4xl font-serif font-bold tracking-tighter text-white">
              ব্যাগ
            </h2>
          </div>
          <button
            onClick={onClose}
            className="luxury-border silk-glass flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/40 transition-all hover:bg-red-500/20 hover:text-white"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="no-scrollbar flex-1 space-y-6 overflow-y-auto p-8">
          {items.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <p className="text-center text-white/40">
                আপনার ব্যাগ খালি রয়েছে
              </p>
            </div>
          ) : (
            items.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onUpdateQuantity={(delta) => onUpdateQuantity(item.id, delta)}
                onRemove={() => onRemove(item.id)}
              />
            ))
          )}
        </div>

        {/* Summary */}
        {items.length > 0 && (
          <CartSummary total={total} onCheckout={onCheckout} />
        )}
      </div>
    </div>
  );
}
