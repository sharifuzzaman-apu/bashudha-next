export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] pt-24 flex items-center justify-center px-10 overflow-hidden"
    >
      <div className="relative z-10 grid w-full max-w-[1500px] grid-cols-1 items-center gap-16 lg:grid-cols-12">
        <div className="order-2 space-y-12 text-center lg:order-1 lg:col-span-5 lg:text-left">
          <div className="space-y-6">
            <span className="animate-reveal block text-[12px] font-bold uppercase tracking-[1.2em] text-bashudha-gold">
              Atelier 2025 Series
            </span>
            <div className="py-4">
              <h2 className="animate-reveal text-8xl font-bold leading-[1.2] tracking-tighter md:text-[10rem]">
                <span className="brand-signature gold-glass-text pb-4">
                  বসুধা
                </span>
              </h2>
            </div>
          </div>

          <p className="mx-auto max-w-sm text-3xl font-light italic leading-relaxed tracking-tight text-white/20 lg:mx-0">
            যেখানে প্রতিটি ডিজাইন আভিজাত্যের আধুনিক বহিঃপ্রকাশ।
          </p>

          <div className="flex flex-col items-center gap-8 pt-6 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#collection"
              className="group relative overflow-hidden rounded-full bg-bashudha-gold px-16 py-6 text-[12px] font-bold uppercase tracking-[0.6em] text-bashudha-emerald transition-all duration-200 shadow-[0_30px_60px_rgba(245,158,11,0.2)] hover:scale-105 active:scale-95"
            >
              সংগ্রহ দেখুন
            </a>
            <a
              href="#contact"
              className="silk-glass rounded-full px-12 py-6 text-[12px] font-bold uppercase tracking-[0.6em] text-white transition-all hover:bg-white/10"
            >
              আমাদের গল্প
            </a>
          </div>
        </div>

        <div className="order-1 flex h-[600px] items-center justify-center lg:order-2 lg:col-span-7 md:h-[800px]">
          <div className="luxury-border silk-glass absolute top-0 right-0 h-[90%] w-[95%] rotate-2 overflow-hidden rounded-[4rem] shadow-[0_60px_120px_rgba(0,0,0,0.5)] transition-all duration-[2000ms] hover:scale-[1.02] hover:rotate-0">
            <img
              src="https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&q=80&w=1200"
              alt="Runway Premiere"
              className="h-full w-full scale-110 object-cover opacity-70 transition-all duration-[10000ms]"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-bashudha-emerald/40 to-transparent" />
          </div>

          <div className="luxury-border silk-glass animate-float-slow absolute bottom-12 left-0 hidden h-[55%] w-[50%] -rotate-4 overflow-hidden rounded-[3rem] shadow-2xl md:block">
            <img
              src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800"
              alt="Silk Detail"
              className="h-full w-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bashudha-emerald/60 via-transparent to-transparent" />
          </div>

          <div className="luxury-border silk-glass absolute top-1/4 -right-12 hidden rounded-[2.5rem] p-12 shadow-2xl lg:block">
            <p className="brand-signature gold-glass-text mb-4 text-6xl font-bold leading-none">
              Atelier
            </p>
            <div className="mb-4 h-px w-full bg-white/10" />
            <p className="text-[11px] font-black uppercase tracking-[0.8em] text-white/20">
              Prestige Series
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
