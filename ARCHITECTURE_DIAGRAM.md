# Data Flow Architecture

## How Everything Connects

```
┌─────────────────────────────────────────────────────────────────────┐
│                         page.tsx (30 lines)                         │
│  - Just renders components                                          │
│  - Receives all data from usePageLogic                             │
│  - Zero business logic                                              │
└────────────────┬────────────────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────────────────┐
│                     usePageLogic (Orchestrator)                     │
│  ┌─────────────┐  ┌──────────────┐  ┌─────────────┐  ┌───────────┐ │
│  │  useCart    │  │ useProducts  │  │ useReviews  │  │ useStyling│ │
│  │             │  │              │  │             │  │ Assistant │ │
│  │ • cart      │  │ • ladies     │  │ • reviews   │  │ • query   │ │
│  │ • addToCart │  │ • kids       │  │ • count     │  │ • response│ │
│  │ • cartTotal │  │ • newArrivals│  │             │  │ • loading │ │
│  │ • handlers  │  │ • loading    │  │             │  │ • error   │ │
│  └─────────────┘  └──────────────┘  └─────────────┘  └───────────┘ │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │ Also manages UI state:                                       │   │
│  │ • isCartOpen, isStylistOpen                                 │   │
│  │ • All handler functions                                      │   │
│  │ • Effect initialization                                      │   │
│  └──────────────────────────────────────────────────────────────┘   │
└────────────┬──────────────────────────────┬──────────────┬──────────┘
             │                              │              │
             ▼                              ▼              ▼
      ┌────────────────┐        ┌──────────────────┐  ┌──────────────┐
      │  Components    │        │  Custom Hooks    │  │ localStorage │
      │  (UI Only)     │        │  (Business Logic)│  │  (Persistence)
      │                │        │                  │  └──────────────┘
      │ • Navbar       │        │ • useCart.ts     │
      │ • Hero         │        │ • useProducts.ts │
      │ • Sections     │        │ • useReviews.ts  │
      │ • Cart         │        │ • useStyling...  │
      │ • Buttons      │        │ • And more!      │
      │ • Forms        │        │                  │
      └────────────────┘        └──────────────────┘
```

---

## State Flow

```
User Action (click button, type form)
        ↓
Component handles event
        ↓
Calls handler from props
        ↓
Handler updates hook state
        ↓
Hook state changes
        ↓
Components re-render with new props
        ↓
UI updates
```

---

## File Organization

```
src/
│
├── app/
│   ├── page.tsx                 ← Entry point (just renders)
│   ├── layout.tsx               ← Root layout
│   └── api/
│       └── styling/route.ts     ← Backend API endpoint
│
├── components/                  ← All UI components
│   ├── hooks/                   ← ALL business logic
│   │   ├── usePageLogic.ts      ← Main orchestrator
│   │   ├── useCart.ts
│   │   ├── useProducts.ts
│   │   ├── useReviews.ts
│   │   ├── useStylingAssistant.ts
│   │   ├── useAutoScroll.ts
│   │   ├── useIntersectionFade.ts
│   │   └── ...more hooks
│   │
│   ├── ui/                      ← Reusable UI blocks
│   │   ├── Buttons.tsx
│   │   ├── Badge.tsx
│   │   ├── SectionTitle.tsx
│   │   └── ...more UI
│   │
│   ├── sections/                ← Page sections (no logic)
│   │   ├── HeroSection.tsx
│   │   ├── ProductSection.tsx   ← Reusable
│   │   ├── LadiesSection.tsx    ← Uses ProductSection
│   │   ├── KidsSection.tsx      ← Uses ProductSection
│   │   └── ...more sections
│   │
│   ├── product/                 ← Product components
│   │   ├── ProductCard.tsx
│   │   ├── ProductGrid.tsx
│   │   └── ...
│   │
│   ├── cart/                    ← Cart components
│   │   ├── CartDrawer.tsx
│   │   ├── CartItem.tsx
│   │   └── ...
│   │
│   ├── contact/                 ← Contact components
│   │   ├── ContactForm.tsx
│   │   ├── ContactInfo.tsx
│   │   └── ...
│   │
│   ├── layout/                  ← Layout components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── ...
│   │
│   └── effects/                 ← Animation components
│       ├── AutoScrollCarousel.tsx
│       └── ...
│
├── lib/
│   ├── type.ts                  ← TypeScript types
│   ├── styles.ts                ← Tailwind constants
│   ├── contants.ts              ← Data constants
│   ├── navigation.ts            ← Navigation links
│   └── ...
│
└── services/
    └── styling.ts               ← API integration
```

---

## Component vs Hook Responsibility

### ✅ Components Do

- Render JSX
- Receive data via props
- Call handlers on user interaction
- Apply styling

### ❌ Components Don't Do

- Manage state (useState)
- Fetch data (fetch/API calls)
- Handle side effects (useEffect)
- Business logic

---

### ✅ Hooks Do

- Manage state
- Fetch data
- Handle side effects
- Business logic
- Return data and handlers

### ❌ Hooks Don't Do

- Render JSX
- Manage UI presentation
- Have side-effects from rendering

---

## Communication Pattern

```
page.tsx
  ↓ calls
usePageLogic()
  ├─ returns { cart, products, reviews, handlers }
  ├─ cart.addToCart passed as prop
  └─ handlers.handleCheckout passed as prop
  ↓
Navbar receives props
  ├─ cartCount (displays)
  └─ onCartToggle (calls on click)
  ↓ user clicks
onCartToggle called
  ↓
setIsCartOpen(true) in usePageLogic
  ↓
CartDrawer receives isOpen={true}
  ├─ renders
  └─ awaits user action
```

---

## Adding a New Feature

```
1. Create Hook
   src/components/hooks/useNewFeature.ts
   export function useNewFeature() {
     const [state, setState] = useState();
     return { state, handler };
   }

2. Add to usePageLogic
   const newFeature = useNewFeature();
   return { newFeature };

3. Create Component
   src/components/NewComponent.tsx
   function NewComponent({ data, onAction }) {
     return <div onClick={onAction}>{data}</div>;
   }

4. Use in page.tsx
   <NewComponent
     data={newFeature.state}
     onAction={newFeature.handler}
   />

Done! ✅
```

---

## Testing Strategy

```
Test Hooks (Easy)
  ├─ useCart
  ├─ useProducts
  ├─ useReviews
  └─ useStylingAssistant

Test Components (Minimal - just rendering)
  ├─ Check if props render
  └─ Check if click handlers call onAction

Don't test: page.tsx (just orchestration)
```

---

## API Integration Points

```
services/styling.ts
        ↓
getStylingAdvice(prompt)
        ↓
useStylingAssistant hook
        ↓
StyleAssistant component
        ↓
User sees response

To switch providers:
1. Update services/styling.ts
2. Done! Everything else stays the same
```

---

## Performance Optimization

```
useCart
├─ useMemo: cartTotal (only recalculates when cart changes)
└─ useCallback: handlers (only recreate if deps change)

useProducts
├─ useMemo: filtered lists (only filter when products change)
└─ Memoized on category match

Result: Only necessary re-renders
```

---

This architecture ensures your code is:

- **Clean** ✨
- **Maintainable** 🔧
- **Testable** ✅
- **Scalable** 📈
- **API-Ready** 🚀
