'use client';

import { NAV_LINKS } from '@/src/lib/navigation';

export function Footer() {
  return (
    <footer className="px-6 pb-16 pt-8">
      <div className="luxury-border silk-glass relative mx-auto max-w-[1300px] overflow-hidden rounded-[4rem] p-16 shadow-2xl">
        <div className="relative z-10 grid grid-cols-1 items-start gap-16 md:grid-cols-12">
          <div className="space-y-8 md:col-span-5">
            <a
              href="#home"
              className="font-serif text-6xl font-bold tracking-tighter transition-all duration-500 hover:scale-105"
            >
              <span className="brand-signature gold-glass-text">বসুধা</span>
            </a>
            <p className="max-w-sm text-xl font-light italic leading-relaxed text-white/30">
              আভিজাত্যের আধুনিক বহিঃপ্রকাশ। প্রতিটি সুতোয় বোনা আমাদের শৈল্পিক
              গল্প এবং ঐতিহ্যের ছোঁয়া।
            </p>
            <div className="flex items-center space-x-6">
              <div className="luxury-border silk-glass flex h-10 w-10 items-center justify-center rounded-full text-white/40 transition-all hover:border-bashudha-gold hover:text-bashudha-gold">
                <span className="text-xs font-black">FB</span>
              </div>
              <div className="luxury-border silk-glass flex h-10 w-10 items-center justify-center rounded-full text-white/40 transition-all hover:border-bashudha-gold hover:text-bashudha-gold">
                <span className="text-xs font-black">IG</span>
              </div>
            </div>
          </div>

          <div className="space-y-8 md:col-span-3">
            <h4 className="text-[12px] font-bold uppercase tracking-[0.6em] text-bashudha-gold">
              ন্যাভিগেশন
            </h4>
            <ul className="space-y-4">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[12px] font-bold uppercase tracking-[0.6em] text-white/40 transition-all hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8 md:col-span-4">
            <h4 className="text-[12px] font-bold uppercase tracking-[0.6em] text-bashudha-gold">
              যোগাযোগ
            </h4>
            <div className="space-y-4">
              <p className="text-[12px] font-bold uppercase tracking-[0.4em] text-white/40">
                বনানী, ঢাকা-১২১৩, বাংলাদেশ।
              </p>
              <p className="text-[12px] font-bold uppercase tracking-[0.4em] text-white/40">
                info@bashudha.com
              </p>
              <p className="text-[12px] font-bold uppercase tracking-[0.4em] text-white/40">
                +৮৮০ ১৭১২-৩৪৫৬৭৮
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-center md:flex-row">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/20">
            © ২০২৫ বসুধা Atelier. সর্বস্বত্ব সংরক্ষিত।
          </span>
          <div className="flex space-x-8">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/10 transition-colors hover:text-white/30">
              Privacy
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/10 transition-colors hover:text-white/30">
              Terms
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
