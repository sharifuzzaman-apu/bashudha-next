interface ContactFormProps {
  onSubmit?: (e: React.FormEvent<HTMLFormElement>) => void;
}

export function ContactForm({ onSubmit }: ContactFormProps) {
  return (
    <form className="space-y-6" onSubmit={onSubmit}>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <label className="space-y-1.5 border-b border-white/10 pb-3">
          <span className="block text-[12px] font-bold uppercase tracking-[0.4em] text-white/30">
            নাম
          </span>
          <input
            type="text"
            placeholder="Full Name"
            className="w-full bg-transparent text-xl font-serif italic text-white focus:outline-none"
          />
        </label>
        <label className="space-y-1.5 border-b border-white/10 pb-3">
          <span className="block text-[12px] font-bold uppercase tracking-[0.4em] text-white/30">
            ইমেইল
          </span>
          <input
            type="email"
            placeholder="Email Address"
            className="w-full bg-transparent text-xl font-serif italic text-white focus:outline-none"
          />
        </label>
      </div>

      <label className="space-y-1.5 border-b border-white/10 pb-3">
        <span className="block text-[12px] font-bold uppercase tracking-[0.4em] text-white/30">
          আপনার বার্তা
        </span>
        <textarea
          rows={2}
          placeholder="Tell us how we can help..."
          className="w-full resize-none bg-transparent text-xl font-serif italic text-white focus:outline-none"
        />
      </label>

      <button
        type="submit"
        className="luxury-border silk-glass group flex w-full items-center justify-center rounded-xl border border-white/10 bg-white/5 py-5 text-[12px] font-bold uppercase tracking-[0.4em] text-white transition-all duration-700 hover:bg-bashudha-gold hover:text-bashudha-emerald"
      >
        পাঠিয়ে দিন
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="ml-3 h-3.5 w-3.5 transition-transform group-hover:translate-x-2"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M14 5l7 7m0 0l-7 7m7-7H3"
          />
        </svg>
      </button>
    </form>
  );
}
