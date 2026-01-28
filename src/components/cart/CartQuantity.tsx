interface CartQuantityProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
}

export function CartQuantity({
  quantity,
  onIncrease,
  onDecrease,
}: CartQuantityProps) {
  return (
    <div className="flex items-center space-x-3 rounded-full border border-white/10 bg-white/5 px-3 py-1">
      <button
        onClick={onDecrease}
        className="text-base font-light text-white/40 transition-colors hover:text-bashudha-gold"
      >
        −
      </button>
      <span className="text-[12px] font-black text-white">{quantity}</span>
      <button
        onClick={onIncrease}
        className="text-base font-light text-white/40 transition-colors hover:text-bashudha-gold"
      >
        +
      </button>
    </div>
  );
}
