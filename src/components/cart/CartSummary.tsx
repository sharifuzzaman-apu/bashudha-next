interface CartSummaryProps {
  total: number;
  onCheckout: () => void;
  isLoading?: boolean;
}

export function CartSummary({
  total,
  onCheckout,
  isLoading = false,
}: CartSummaryProps) {
  return (
    <div className="border-t border-white/5 bg-black/60 p-8 backdrop-blur-3xl">
      <div className="mb-6 flex items-end justify-between">
        <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/30">
          Total
        </span>
        <span className="text-4xl font-serif font-bold tracking-tighter text-white">
          ৳{total}
        </span>
      </div>
      <button
        onClick={onCheckout}
        disabled={isLoading}
        className="w-full rounded-[1rem] bg-bashudha-gold py-3 text-[12px] font-black uppercase tracking-[0.4em] text-bashudha-emerald transition-transform shadow-xl hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? 'প্রক্রিয়াধীন...' : 'ক্রয় সম্পন্ন করুন'}
      </button>
    </div>
  );
}
