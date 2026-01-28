'use client';

import { useState } from 'react';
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] w-full px-4 py-4 md:top-8 md:left-1/2 md:-translate-x-1/2 md:w-[95%] md:max-w-[1300px] md:px-0 md:py-0">
      <div className="silk-glass px-6 py-4 md:px-10 md:py-5 flex items-center justify-between shadow-2xl luxury-border rounded-lg md:rounded-full border-white/5">
        <a
          href="#home"
          className="font-serif font-bold text-4xl md:text-6xl tracking-tighter transition-all duration-500 hover:scale-105"
        >
          <span className="gold-glass-text">বসুধা</span>
        </a>

        {/* Desktop Menu */}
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

        {/* Mobile & Desktop Icons */}
        <div className="flex items-center space-x-4">
          <button
            onClick={onCartToggle}
            className="relative group p-3 md:p-4 rounded-full silk-glass luxury-border transition-all duration-500 hover:bg-bashudha-gold hover:text-bashudha-emerald"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 md:h-6 md:w-6"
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
              <span className="absolute -top-1 -right-1 flex h-5 w-5 md:h-6 md:w-6 items-center justify-center rounded-full border-2 border-bashudha-emerald bg-bashudha-gold text-[10px] md:text-[11px] font-black text-bashudha-emerald">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-3 rounded-full silk-glass luxury-border transition-all duration-500 hover:bg-bashudha-gold hover:text-bashudha-emerald"
          >
            {mobileMenuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="xl:hidden mt-4 silk-glass px-6 py-6 rounded-lg luxury-border border-white/5 shadow-2xl animate-reveal">
          <div className="flex flex-col space-y-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={handleNavClick}
                className="text-sm font-bold uppercase tracking-[0.3em] text-white/60 transition-all hover:text-bashudha-gold py-2 border-b border-white/10 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                onStylistToggle();
                handleNavClick();
              }}
              className="text-sm font-bold text-bashudha-gold bg-bashudha-gold/10 px-6 py-3 rounded-lg luxury-border uppercase tracking-[0.2em] transition-all hover:bg-bashudha-gold hover:text-bashudha-emerald mt-4"
            >
              AI কনসিয়ার্জ
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
