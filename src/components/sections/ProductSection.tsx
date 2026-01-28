import type { ReactNode } from 'react';
import type { Product } from '@/src/lib/type';
import { Section } from '../layout/Section';
import { StickySidebar } from '../layout/StickySidebar';
import { SectionTitle } from '../ui/SectionTitle';
import { ProductGrid } from '../product/ProductGrid';

interface ProductSectionProps {
  id: string;
  label: string;
  title: string;
  description: string;
  buttonText: string;
  products: Product[];
  onAddToCart: (product: Product) => void;
  sidebarPosition?: 'left' | 'right';
  gridColumns?: number;
}

export function ProductSection({
  id,
  label,
  title,
  description,
  buttonText,
  products,
  onAddToCart,
  sidebarPosition = 'left',
  gridColumns = 3,
}: ProductSectionProps) {
  const isLeftSidebar = sidebarPosition === 'left';

  return (
    <Section id={id}>
      <div className="flex flex-col gap-16 lg:flex-row">
        {isLeftSidebar && (
          <StickySidebar position="left">
            <SectionTitle
              label={label}
              title={title}
              description={description}
            />
            <div className="pt-6">
              <button className="luxury-border silk-glass rounded-full px-8 py-3 text-[11px] font-black uppercase tracking-[0.3em] text-white transition-all duration-700 hover:bg-bashudha-gold hover:text-bashudha-emerald">
                {buttonText}
              </button>
            </div>
          </StickySidebar>
        )}

        <div
          className={isLeftSidebar ? 'lg:w-3/4' : 'order-2 lg:order-1 lg:w-3/4'}
        >
          <ProductGrid
            products={products}
            onAddToCart={onAddToCart}
            columns={gridColumns}
          />
        </div>

        {!isLeftSidebar && (
          <StickySidebar
            position="right"
            className="order-1 text-right lg:order-2"
          >
            <SectionTitle
              label={label}
              title={title}
              description={description}
            />
            <div className="pt-6">
              <button className="luxury-border silk-glass rounded-full px-8 py-3 text-[11px] font-black uppercase tracking-[0.3em] text-white transition-all duration-700 hover:bg-bashudha-gold hover:text-bashudha-emerald">
                {buttonText}
              </button>
            </div>
          </StickySidebar>
        )}
      </div>
    </Section>
  );
}
