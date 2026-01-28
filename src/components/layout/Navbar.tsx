'use client';

import { NAV_LINKS } from '@/src/lib/navigation';

interface NavbarProps {
  onCartToggle: () => void;
  onStylistToggle: () => void;
  cartCount: number;
}

export function Navbar({
  cartCount,
  onCartToggle,
  onStylistToggle,
}: NavbarProps) {
  return (
    <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] w-[95%] max-w-[1300px] animate-reveal">
      <div className="silk-glass px-10 py-5 flex items-center justify-between shadow-2xl luxury-border rounded-full border-white/5">
        <a
          href="#home"
          className="font-serif font-bold text-6xl tracking-tighter transition-all duration-500 hover:scale-105"
        >
          <span className="gold-glass-text">বসুধা</span>
        </a>

        <div className="hidden xl:flex items-center space-x-12">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[12px] font-bold uppercase tracking-[0.6em] text-white/40 transition-all hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={onStylistToggle}
            className="text-[12px] font-bold text-bashudha-gold bg-bashudha-gold/5 px-8 py-3 rounded-full luxury-border uppercase tracking-[0.3em] shadow-sm transition-all hover:bg-bashudha-gold hover:text-bashudha-emerald"
          >
            AI কনসিয়ার্জ
          </button>
        </div>

        <div className="flex items-center space-x-6">
          <button
            onClick={onCartToggle}
            className="relative group p-4 rounded-full silk-glass luxury-border transition-all duration-500 hover:bg-bashudha-gold hover:text-bashudha-emerald"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-bashudha-emerald bg-bashudha-gold text-[11px] font-black text-bashudha-emerald">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
