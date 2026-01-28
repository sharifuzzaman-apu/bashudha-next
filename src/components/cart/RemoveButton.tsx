import type { CartItem } from '@/src/lib/type';

interface RemoveButtonProps {
  onClick: () => void;
  label?: string;
}

export function RemoveButton({ onClick, label = 'সরান' }: RemoveButtonProps) {
  return (
    <button
      onClick={onClick}
      className="text-[9px] font-black uppercase tracking-[0.2em] text-red-400/60 transition-colors hover:text-red-300"
    >
      {label}
    </button>
  );
}
