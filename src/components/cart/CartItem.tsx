import type { CartItem } from '@/src/lib/type';
import { CartQuantity } from './CartQuantity';
import { RemoveButton } from './RemoveButton';

interface CartItemProps {
  item: CartItem;
  onUpdateQuantity: (delta: number) => void;
  onRemove: () => void;
}

export function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  return (
    <div className="group flex gap-4">
      <div className="luxury-border silk-glass h-24 w-16 flex-shrink-0 overflow-hidden rounded-[1rem] border border-white/10">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover opacity-80"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between py-1">
        <div className="space-y-0.5">
          <h4 className="text-lg font-serif font-bold tracking-tighter text-white">
            {item.name}
          </h4>
          <p className="text-base font-bold text-bashudha-gold">
            ৳{item.price}
          </p>
        </div>
        <div className="flex items-center justify-between">
          <CartQuantity
            quantity={item.quantity}
            onIncrease={() => onUpdateQuantity(1)}
            onDecrease={() => onUpdateQuantity(-1)}
          />
          <RemoveButton onClick={onRemove} />
        </div>
      </div>
    </div>
  );
}
