# Bashudha Atelier - Clean Architecture

## What Changed? ✨

Your project has been **completely refactored** for maintainability and API-readiness.

### Before vs After

**Before:**

- Logic mixed in components
- 300+ lines in `page.tsx`
- Duplicate Tailwind classes everywhere
- Hard to test
- Difficult to integrate APIs

**After:**

- ✅ All logic in custom hooks
- ✅ 30-line clean `page.tsx`
- ✅ Reusable styled components
- ✅ Easy to test (hooks isolated)
- ✅ APIs integrate seamlessly

---

## New Files Created

### Hooks (Business Logic)

- `src/components/hooks/usePageLogic.ts` - Main orchestrator
- `src/components/hooks/useProducts.ts` - Product filtering
- `src/components/hooks/useReviews.ts` - Review logic
- `src/components/hooks/useStylingAssistant.ts` - Form + API

### Reusable UI Components

- `src/components/ui/Buttons.tsx` - Button collection
- `src/lib/styles.ts` - Tailwind class constants

### Contact Components

- `src/components/contact/ContactForm.tsx`
- `src/components/contact/ContactInfo.tsx`
- `src/components/contact/ContactIcon.tsx`

### Sections

- `src/components/sections/ProductSection.tsx` - Reusable product layout

---

## Project Structure

```
src/
├── components/
│   ├── hooks/              ← ALL LOGIC HERE
│   │   ├── usePageLogic.ts
│   │   ├── useCart.ts
│   │   ├── useProducts.ts
│   │   ├── useReviews.ts
│   │   ├── useStylingAssistant.ts
│   │   └── ...
│   │
│   ├── ui/                 ← REUSABLE UI
│   │   ├── Buttons.tsx
│   │   ├── Badge.tsx
│   │   └── ...
│   │
│   ├── sections/           ← NO LOGIC
│   ├── product/            ← NO LOGIC
│   ├── cart/               ← NO LOGIC
│   └── ...
│
├── lib/
│   ├── styles.ts           ← TAILWIND CONSTANTS
│   ├── type.ts
│   ├── contants.ts
│   └── navigation.ts
│
└── app/
    ├── page.tsx            ← JUST RENDERING (30 lines!)
    └── api/
```

---

## How to Use

### 1. Update Components with New Data

When you fetch products from API, hooks handle it:

```tsx
// In useProducts.ts - just update this one place
export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    // Fetch from API instead of constants
    fetch('/api/products')
      .then((r) => r.json())
      .then(setProducts);
  }, []);

  // Rest of logic stays the same
  return { ladiesProducts, kidsProducts, newArrivals };
}

// ✅ Components automatically use new data
// ✅ No changes needed to rendering code
```

### 2. Add New State

Create a new hook, add to `usePageLogic`:

```tsx
// src/components/hooks/useFilters.ts
export function useFilters() {
  const [priceRange, setPriceRange] = useState([0, 10000]);
  return { priceRange, setPriceRange };
}

// src/components/hooks/usePageLogic.ts
export function usePageLogic() {
  // ... existing code ...
  const filters = useFilters();  // ← Add here

  return { /* ... */, filters };
}

// src/app/page.tsx - automatically available
```

### 3. Update Button Styles

All buttons use the same classes. Change in one place:

```tsx
// lib/styles.ts
export const BUTTON_STYLES = {
  primary: 'hover:bg-purple-600 ...', // ← Change here
};

// ✅ All 50 buttons in app update instantly
```

---

## Key Benefits

| Feature             | Before              | After                |
| ------------------- | ------------------- | -------------------- |
| **Page Component**  | 300+ lines          | 30 lines             |
| **Logic Location**  | Mixed in components | Isolated in hooks    |
| **Adding Features** | Modify 3+ files     | Add 1 hook           |
| **Testing**         | Complex             | Simple (test hooks)  |
| **API Integration** | Refactor components | Update service layer |
| **Code Reuse**      | Low                 | High                 |

---

## Next Steps

### To Add API Integration:

1. **Products API:**

   ```tsx
   // Update src/components/hooks/useProducts.ts
   // Change: const products = useMemo(() => PRODUCTS, []);
   // To: fetch('/api/products').then(setProducts)
   ```

2. **Reviews API:**

   ```tsx
   // Same as above in src/components/hooks/useReviews.ts
   ```

3. **Categories API:**
   ```tsx
   // Create: src/components/hooks/useCategories.ts
   // Fetch from /api/categories
   ```

### To Add New Pages:

1. Create page component
2. Create custom logic hook
3. Use in page (like current `page.tsx`)

### To Add Forms:

1. Create hook for form state
2. Create form component (UI only)
3. Add to page via hook

---

## Development Workflow

```
1. Update API in hook
    ↓
2. Hook updates state
    ↓
3. Components receive new props
    ↓
4. Page re-renders
    ↓
5. Done! No component changes needed
```

---

## File Guide

| File              | Purpose          | What to Change     |
| ----------------- | ---------------- | ------------------ |
| `page.tsx`        | Rendering only   | Usually never      |
| `usePageLogic.ts` | Orchestration    | Add new hooks here |
| `useCart.ts`      | Cart state       | Add checkout API   |
| `useProducts.ts`  | Product logic    | Fetch from API     |
| `styles.ts`       | Tailwind classes | Theme changes      |
| `components/**`   | UI presentation  | Style/layout only  |

---

## Common Tasks

### Change theme colors

→ Update `lib/styles.ts`

### Add product filtering

→ Create `useProductFilter.ts` hook

### Add user authentication

→ Create `useAuth.ts` hook

### Change button appearance

→ Update `BUTTON_STYLES` in `lib/styles.ts`

### Add new section

→ Create component + add to `page.tsx`

---

## Support

- Check `ARCHITECTURE.md` for detailed documentation
- Read hook comments for how each works
- Components are intentionally simple (just render)

**Everything is designed to be simple and maintainable!** 🎉
