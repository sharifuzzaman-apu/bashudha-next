'use client';

import { useState } from 'react';
import { useCart } from './useCart';
import { useProducts } from './useProducts';
import { useReviews } from './useReviews';
import { useStylingAssistant } from './useStylingAssistant';
import { useIntersectionFade } from './useIntersectionFade';

/**
 * All page logic in one place
 * This hook separates business logic from UI components
 * Makes it easy to test and update logic without touching components
 */
export function usePageLogic() {
  // UI state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isStylistOpen, setIsStylistOpen] = useState(false);

  // Data and business logic
  const cart = useCart();
  const products = useProducts();
  const reviews = useReviews();
  const stylingAssistant = useStylingAssistant();

  // Effects
  useIntersectionFade('.section-fade');

  // Action handlers
  const handleCartToggle = () => setIsCartOpen((prev) => !prev);
  const handleStylistToggle = () => setIsStylistOpen(true);
  const handleStylistClose = () => {
    setIsStylistOpen(false);
    stylingAssistant.reset();
  };
  const handleCheckout = () => {
    console.log('Checkout with items:', cart.cart);
    // TODO: Integrate with payment API
  };

  return {
    // UI state
    isCartOpen,
    isStylistOpen,
    handlers: {
      handleCartToggle,
      handleStylistToggle,
      handleStylistClose,
      handleCheckout,
    },
    // Data
    cart,
    products,
    reviews,
    stylingAssistant,
  };
}
