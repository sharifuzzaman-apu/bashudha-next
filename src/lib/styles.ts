// Tailwind class constants - avoid repetition and make styling easy to manage
export const BUTTON_STYLES = {
  primary:
    'luxury-border silk-glass rounded-full px-8 py-3 text-[11px] font-black uppercase tracking-[0.3em] text-white transition-all duration-700 hover:bg-bashudha-gold hover:text-bashudha-emerald',
  secondary:
    'silk-glass rounded-full px-12 py-6 text-[12px] font-bold uppercase tracking-[0.6em] text-white transition-all hover:bg-white/10',
  submit:
    'luxury-border silk-glass group flex w-full items-center justify-center rounded-xl border border-white/10 bg-white/5 py-5 text-[12px] font-bold uppercase tracking-[0.4em] text-white transition-all duration-700 hover:bg-bashudha-gold hover:text-bashudha-emerald',
  close:
    'luxury-border silk-glass flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/40 transition-all hover:bg-red-500/20 hover:text-white',
  icon: 'luxury-border silk-glass flex h-14 w-14 items-center justify-center rounded-xl transition-all duration-500 hover:bg-bashudha-gold hover:text-white',
} as const;

export const CARD_STYLES = {
  silk: 'luxury-border silk-glass rounded-[1rem] shadow-lg',
  glassLarge:
    'luxury-border silk-glass relative space-y-10 rounded-[2.5rem] p-10 shadow-2xl md:p-14',
  imageLarge:
    'luxury-border silk-glass absolute top-0 right-0 h-[90%] w-[95%] rotate-2 overflow-hidden rounded-[4rem] shadow-[0_60px_120px_rgba(0,0,0,0.5)] transition-all duration-[2000ms] hover:scale-[1.02] hover:rotate-0',
} as const;

export const TEXT_STYLES = {
  label: 'text-[12px] font-bold uppercase tracking-[0.6em] text-bashudha-gold',
  sectionLabel:
    'text-[12px] font-bold uppercase tracking-[0.4em] text-bashudha-gold',
  subtitle: 'text-[12px] font-bold uppercase tracking-[0.6em] text-white/40',
  bodySmall: 'text-[11px] font-bold uppercase tracking-[0.3em] text-white/30',
} as const;

export const INPUT_STYLES =
  'w-full bg-transparent text-xl font-serif italic text-white focus:outline-none';

export const BORDER_STYLES = {
  divider: 'border-b border-white/10',
  subtle: 'border border-white/10',
} as const;
