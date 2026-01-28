# 🚀 Quick Reference Card

## File Structure at a Glance

```
src/
├── app/
│   ├── page.tsx                    ← START HERE - rendering only
│   ├── layout.tsx
│   └── api/styling/route.ts        ← Backend endpoint
│
├── components/
│   ├── hooks/                      ← ALL LOGIC (testable)
│   │   ├── usePageLogic.ts         ← Main orchestrator
│   │   ├── useCart.ts              ← Cart state
│   │   ├── useProducts.ts          ← Product filtering
│   │   ├── useReviews.ts           ← Reviews
│   │   ├── useStylingAssistant.ts  ← Form + API
│   │   └── ...more hooks
│   │
│   ├── ui/                         ← Reusable UI blocks
│   ├── sections/                   ← Page sections (no logic)
│   ├── product/                    ← Product components
│   ├── cart/                       ← Cart UI
│   ├── contact/                    ← Contact components
│   ├── layout/                     ← Layout (Navbar, Footer)
│   └── effects/                    ← Animations
│
├── lib/
│   ├── styles.ts                   ← Tailwind constants
│   ├── type.ts                     ← Types/interfaces
│   ├── contants.ts                 ← Data constants
│   └── navigation.ts               ← Nav links
│
└── services/
    └── styling.ts                  ← API integration
```

---

## Common Tasks

### Change button style

```tsx
// lib/styles.ts
export const BUTTON_STYLES = {
  primary: '...', // ← Change here
};
// ✅ All buttons update
```

### Add state to page

```tsx
// 1. Create hook: src/components/hooks/useNewThing.ts
export function useNewThing() {
  return { state, handler };
}

// 2. Add to usePageLogic.ts
const newThing = useNewThing();
return { newThing };

// 3. Use in page.tsx
const { newThing } = usePageLogic();
// ✅ Done!
```

### Fetch from API

```tsx
// src/components/hooks/useProducts.ts
export function useProducts() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch('/api/products')
      .then((r) => r.json())
      .then(setProducts);
  }, []);
  // ✅ Rest stays same
}
```

### Create new component

```tsx
// src/components/MyComponent.tsx
interface MyComponentProps {
  data: string;
  onAction: () => void;
}

export function MyComponent({ data, onAction }: MyComponentProps) {
  return <div onClick={onAction}>{data}</div>;
}
```

---

## Architecture Pattern

```
page.tsx
  └── usePageLogic()
       ├── useCart()
       ├── useProducts()
       ├── useReviews()
       └── useStylingAssistant()
            └── Components receive props
```

---

## Key Hooks

### usePageLogic

**What:** Main orchestrator  
**Returns:** All page state and handlers  
**Use:** Once per page

### useCart

**What:** Cart state + localStorage  
**Returns:** { cart, addToCart, removeFromCart, ... }  
**Use:** Anywhere needing cart

### useProducts

**What:** Product filtering  
**Returns:** { ladiesProducts, kidsProducts, ... }  
**Use:** Product sections

### useStylingAssistant

**What:** Form state + API  
**Returns:** { query, response, loading, ... }  
**Use:** Styling assistant modal

---

## Props Flow

```
page.tsx receives usePageLogic() data
         ├─→ passes to Navbar
         │   └─→ Navbar uses cartCount, onCartToggle
         │
         ├─→ passes to RunwaySection
         │   └─→ RunwaySection uses products, onAddToCart
         │
         └─→ passes to CartDrawer
             └─→ CartDrawer uses items, handlers
```

---

## Component Responsibilities

### Components

✅ Receive data as props  
✅ Render JSX  
✅ Call handlers on user action  
✅ Apply styling  
❌ Manage state  
❌ Fetch data  
❌ Business logic

### Hooks

✅ Manage state  
✅ Fetch data  
✅ Business logic  
✅ Side effects  
❌ Render JSX  
❌ Apply styling

---

## Testing

### Test Hook

```tsx
test('useCart', () => {
  const { result } = renderHook(() => useCart());
  act(() => result.current.addToCart(product));
  expect(result.current.cart).toHaveLength(1);
});
```

### Test Component

```tsx
test('ProductCard', () => {
  render(<ProductCard product={mockProduct} />);
  expect(screen.getByText(mockProduct.name)).toBeInTheDocument();
});
```

---

## Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

---

## Tailwind Utilities

```tsx
import { BUTTON_STYLES, CARD_STYLES, TEXT_STYLES } from '@/src/lib/styles';

<button className={BUTTON_STYLES.primary} />
<div className={CARD_STYLES.silk} />
<span className={TEXT_STYLES.label} />
```

---

## Common Patterns

### Conditional Rendering

```tsx
{
  isOpen && <Component />;
}
{
  loading && <Spinner />;
}
{
  error && <ErrorMessage />;
}
```

### List Rendering

```tsx
{
  items.map((item) => <Item key={item.id} {...item} />);
}
```

### Event Handling

```tsx
<button onClick={() => handler(id)}>Action</button>
```

### Form Handling

```tsx
<input value={query} onChange={(e) => setQuery(e.target.value)} />
```

---

## Environment Variables

Create `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:3000
API_KEY=your_gemini_api_key
```

---

## Debugging

1. Check browser console for errors
2. Check browser DevTools → Network for API calls
3. Add console.log in hooks to debug state
4. Use React DevTools to inspect components

---

## Performance Tips

- ✅ Hooks use useMemo for expensive calculations
- ✅ useCallback memoizes handler functions
- ✅ Components re-render only when props change
- ✅ CSS animations offload to GPU

---

## Deployment

- ✅ Build: `npm run build`
- ✅ Deploy to Vercel (recommended for Next.js)
- ✅ Set environment variables in hosting platform
- ✅ Test: `npm start` (production build)

---

## Resources

- 📖 Read: `ARCHITECTURE.md` - Full architecture guide
- 🎯 Read: `REFACTOR_GUIDE.md` - How to use new structure
- 📊 Read: `ARCHITECTURE_DIAGRAM.md` - Visual diagrams
- 📋 Read: `PROJECT_SUMMARY.md` - Complete summary

---

## Emergency Checklist

- ✅ Code won't compile? Check imports
- ✅ Hook error? Check dependencies array
- ✅ Component not updating? Check props are being passed
- ✅ API call failing? Check environment variables
- ✅ Style not applying? Check Tailwind is imported
- ✅ Component is blank? Add console.log to debug

---

## Remember

- Hooks contain LOGIC
- Components contain UI
- page.tsx just RENDERS
- Props FLOW DOWN
- Handlers FLOW UP

Simple. Clean. Maintainable. 🚀
