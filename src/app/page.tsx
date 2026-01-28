'use client';

import { Navbar } from '@/src/components/layout/Navbar';
import { Footer } from '@/src/components/layout/Footer';
import { StylingAssistant } from '@/src/components/StyleAssistant';
import { HeroSection } from '@/src/components/sections/HeroSection';
import { RunwaySection } from '@/src/components/sections/RunwaySection';
import { LadiesSection } from '@/src/components/sections/LadiesSection';
import { KidsSection } from '@/src/components/sections/KidsSection';
import { ReviewsSection } from '@/src/components/sections/ReviewsSection';
import { ContactSection } from '@/src/components/sections/ContactSection';
import { CartDrawer } from '@/src/components/cart/CartDrawer';
import { usePageLogic } from '@/src/components/hooks/usePageLogic';

export default function HomePage() {
  const {
    isCartOpen,
    isStylistOpen,
    handlers,
    cart,
    products,
    reviews,
    stylingAssistant,
  } = usePageLogic();

  return (
    <div className="relative min-h-screen font-sans bg-[#011612]">
      <Navbar
        cartCount={cart.cartCount}
        onCartToggle={handlers.handleCartToggle}
        onStylistToggle={handlers.handleStylistToggle}
      />

      <main className="space-y-16 pb-24">
        <HeroSection />
        <RunwaySection
          products={products.newArrivals}
          onAddToCart={cart.addToCart}
        />
        <LadiesSection
          products={products.ladiesProducts}
          onAddToCart={cart.addToCart}
        />
        <KidsSection
          products={products.kidsProducts}
          onAddToCart={cart.addToCart}
        />
        <ReviewsSection reviews={reviews.reviews} />
        <ContactSection />
      </main>

      <StylingAssistant
        isOpen={isStylistOpen}
        onClose={handlers.handleStylistClose}
        {...stylingAssistant}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart.cart}
        total={cart.cartTotal}
        onClose={() => {
          handlers.handleCartToggle();
        }}
        onUpdateQuantity={cart.updateQuantity}
        onRemove={cart.removeFromCart}
        onCheckout={handlers.handleCheckout}
      />

      <Footer />
    </div>
  );
}
