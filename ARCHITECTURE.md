# Project Architecture Documentation

## Overview

This document explains the cleaned-up, maintainable architecture of Bashudha Atelier.

## Core Principles

1. **Separation of Concerns** - Logic separated from UI
2. **Reusability** - Components and hooks used across the app
3. **Simplicity** - No complex state management, easy to understand
4. **API-Ready** - Hooks designed for easy API integration

---

## File Structure

```
src/
├── app/
│   ├── page.tsx                          # ONLY rendering, no logic
│   ├── layout.tsx
│   └── api/
│       └── styling/route.ts              # Backend API
│
├── components/
│   ├── hooks/                            # ALL business logic here
│   │   ├── usePageLogic.ts              # Main page state orchestrator
│   │   ├── useCart.ts                    # Cart state + localStorage
│   │   ├── useProducts.ts                # Product filtering logic
│   │   ├── useReviews.ts                 # Review data logic
│   │   ├── useStylingAssistant.ts        # Styling form state + API
│   │   ├── useAutoScroll.ts
│   │   ├── useIntersectionFade.ts
│   │   └── README.md
│   │
│   ├── ui/                               # Reusable UI components
│   │   ├── Buttons.tsx                   # PrimaryButton, SecondaryButton, etc.
│   │   ├── Badge.tsx
│   │   ├── Divider.tsx
│   │   ├── GoldButton.tsx
│   │   ├── IconButton.tsx
│   │   ├── LuxuryCard.tsx
│   │   ├── SectionTitle.tsx
│   │   └── SilkGlass.tsx
│   │
│   ├── layout/                           # Layout components (no logic)
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── Section.tsx
│   │   └── StickySidebar.tsx
│   │
│   ├── sections/                         # Page sections (no logic)
│   │   ├── HeroSection.tsx
│   │   ├── RunwaySection.tsx
│   │   ├── ProductSection.tsx            # Reusable product layout
│   │   ├── LadiesSection.tsx
│   │   ├── KidsSection.tsx
│   │   ├── ReviewsSection.tsx
│   │   ├── ContactSection.tsx
│   │   └── README.md
│   │
│   ├── product/                          # Product-related components
│   │   ├── ProductCard.tsx
│   │   ├── ProductGrid.tsx
│   │   ├── ProductImage.tsx
│   │   ├── PriceTag.tsx
│   │   ├── AddToCartButton.tsx
│   │   └── README.md
│   │
│   ├── cart/                             # Cart components (no logic)
│   │   ├── CartDrawer.tsx
│   │   ├── CartItem.tsx
│   │   ├── CartQuantity.tsx
│   │   ├── CartSummary.tsx
│   │   ├── RemoveButton.tsx
│   │   └── README.md
│   │
│   ├── contact/                          # Contact form components
│   │   ├── ContactForm.tsx
│   │   ├── ContactInfo.tsx
│   │   ├── ContactIcon.tsx
│   │   └── README.md
│   │
│   ├── reviews/                          # Review components
│   │   ├── RatingStars.tsx
│   │   ├── ReviewCard.tsx
│   │   └── ReviewCarousel.tsx
│   │
│   ├── effects/                          # Animation/effect components
│   │   ├── AutoScrollCarousel.tsx
│   │   ├── FadeInOnView.tsx
│   │   └── HoverPause.tsx
│   │
│   ├── runway/                           # Runway-specific components
│   │   ├── RunwayCard.tsx
│   │   └── RunwayCarousel.tsx
│   │
│   └── StyleAssistant.tsx                # AI styling assistant (UI only)
│
├── lib/
│   ├── type.ts                           # TypeScript interfaces
│   ├── contants.ts                       # Product/review data
│   ├── navigation.ts                     # Shared navigation links
│   ├── styles.ts                         # Reusable Tailwind classes
│   └── README.md
│
└── services/
    └── styling.ts                        # API integration service
```

---

## How It Works

### 1. **Page Component** (`page.tsx`)

```tsx
// Pure rendering - delegates all logic to usePageLogic
export default function HomePage() {
  const { isCartOpen, handlers, cart, products, reviews } = usePageLogic();
  // Just renders components, no business logic
}
```

### 2. **usePageLogic Hook** - The Orchestrator

Combines all business logic in one place:

```tsx
export function usePageLogic() {
  // State management
  const cart = useCart();
  const products = useProducts();
  const reviews = useReviews();
  const stylingAssistant = useStylingAssistant();

  // UI state
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Action handlers
  const handleCartToggle = () => { ... };

  return { /* all data & handlers */ };
}
```

### 3. **Individual Hooks** - Single Responsibility

**`useCart()`** - Cart state + localStorage persistence

- Only handles: adding, removing, updating cart items
- Ready for: API integration (checkout, saved carts)

**`useProducts()`** - Product filtering logic

- Only handles: filtering products by category
- Ready for: API integration (fetch from server)

**`useStylingAssistant()`** - Form state + API integration

- Only handles: form state, API calls, error handling
- Ready for: different AI providers, websockets

### 4. **Components** - Presentation Only

All components receive data as props, zero logic:

```tsx
function ProductCard({ product, onAddToCart }) {
  // Only renders, no useState, no business logic
  return <div>...</div>;
}
```

---

## Adding APIs - Step by Step

### Example: Replace Static Products with API

**Before:**

```tsx
const products = useProducts(); // Returns filtered PRODUCTS array
```

**After:**

```tsx
// 1. Update useProducts.ts to fetch from API
export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/products')
      .then((r) => r.json())
      .then(setProducts)
      .finally(() => setLoading(false));
  }, []);

  const ladiesProducts = useMemo(
    () => products.filter((p) => p.category === 'নারী'),
    [products],
  );

  return { ladiesProducts, loading };
}

// 2. Components already accept { products, loading }
// No component changes needed!
```

### Example: Update Styling API

**Before:**

```tsx
// useStylingAssistant.ts already calls /api/styling
const advice = await getStylingAdvice(query);
```

**After:**

```tsx
// Just update the service layer
// services/styling.ts
export async function getStylingAdvice(prompt: string) {
  const response = await fetch('/api/styling', {
    method: 'POST',
    body: JSON.stringify({ prompt }),
  });
  // Can switch providers without changing components!
}
```

---

## Component Communication

```
page.tsx (rendering)
    ↓
usePageLogic (orchestration)
    ├─→ useCart (cart logic)
    ├─→ useProducts (product logic)
    ├─→ useReviews (review logic)
    └─→ useStylingAssistant (form + API)
         ↓
    Components receive data as props
         ↓
    User interactions → handler functions
         ↓
    Update hooks → update page
```

---

## Styling System

All repeated Tailwind classes are in `lib/styles.ts`:

```tsx
import { BUTTON_STYLES, CARD_STYLES, TEXT_STYLES } from '@/src/lib/styles';

<button className={BUTTON_STYLES.primary}>Click me</button>
<div className={CARD_STYLES.silk}>Content</div>
```

**Benefits:**

- ✅ Change button style in one place
- ✅ Consistency across app
- ✅ Easy to update theme

---

## Testing Strategy

Each hook can be tested independently:

```tsx
// __tests__/useCart.test.ts
test('useCart adds product', () => {
  const { result } = renderHook(() => useCart());
  act(() => result.current.addToCart(mockProduct));
  expect(result.current.cart).toHaveLength(1);
});
```

Components don't need testing (they're just render functions).

---

## Adding New Features

### Example: Add Product Search

1. **Create hook** (`useProductSearch.ts`):

```tsx
export function useProductSearch(query: string) {
  const [results, setResults] = useState<Product[]>([]);
  useEffect(() => {
    if (!query) return;
    fetch(`/api/products/search?q=${query}`)
      .then((r) => r.json())
      .then(setResults);
  }, [query]);
  return results;
}
```

2. **Update page** (`page.tsx`):

```tsx
const [searchQuery, setSearchQuery] = useState('');
const searchResults = useProductSearch(searchQuery);
```

3. **Create component** (`SearchResults.tsx`):

```tsx
function SearchResults({ products }) {
  return <div>{products.map(p => <ProductCard {...} />)}</div>;
}
```

**No complex logic mixing with UI!**

---

## Summary

| Before                    | After                     |
| ------------------------- | ------------------------- |
| Logic mixed in components | Logic in hooks            |
| Repeated code             | Reusable functions        |
| Hard to test              | Easy to test hooks        |
| Difficult to add APIs     | APIs integrate smoothly   |
| Complex page.tsx          | Simple page.tsx (5 lines) |

---

## Quick Reference

- **Where do I put state?** → Hooks (`src/components/hooks/`)
- **Where do I put UI?** → Components (`src/components/*/`)
- **Where do API calls?** → Services layer + hooks
- **Where do Tailwind classes?** → `lib/styles.ts`
- **Where do data types?** → `lib/type.ts`
- **Where do constants?** → `lib/contants.ts`
