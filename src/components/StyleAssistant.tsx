'use client';

interface StylingAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  query: string;
  setQuery: (value: string) => void;
  response: string | null;
  loading: boolean;
  error: string | null;
  handleSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}

export function StylingAssistant({
  isOpen,
  onClose,
  query,
  setQuery,
  response,
  loading,
  error,
  handleSubmit,
}: StylingAssistantProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-6">
      <div
        className="absolute inset-0 bg-bashudha-charcoal/5 backdrop-blur-3xl"
        onClick={onClose}
      />

      <div className="luxury-border silk-glass relative w-full max-w-xl animate-reveal overflow-hidden rounded-[3rem] p-12 shadow-2xl md:p-16">
        <div className="mb-12 text-center">
          <span className="mb-4 block text-[12px] font-bold uppercase tracking-[0.6em] text-bashudha-gold">
            AI Concierge
          </span>
          <h2 className="mb-6 text-5xl font-serif font-bold tracking-tighter text-bashudha-charcoal">
            স্টাইলিং পরামর্শ
          </h2>
          <p className="mx-auto max-w-[240px] text-sm font-light italic leading-relaxed text-bashudha-charcoal/40">
            "আপনার বিশেষ মুহূর্তকে আরও রঙিন করতে আমাদের শৈল্পিক পরামর্শ নিন।"
          </p>
        </div>

        <form onSubmit={handleSubmit} className="relative mb-8 space-y-4">
          <textarea
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="আপনার স্টাইলিং প্রশ্নটি এখানে লিখুন..."
            className="luxury-border silk-glass min-h-[140px] w-full resize-none rounded-[2rem] py-6 px-8 text-xl font-serif italic text-bashudha-charcoal focus:bg-white/20 focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="absolute bottom-5 right-5 rounded-full bg-bashudha-charcoal px-8 py-3 text-[12px] font-bold uppercase tracking-[0.3em] text-white shadow-2xl transition-all hover:bg-bashudha-gold disabled:opacity-20"
          >
            {loading ? 'অনুসন্ধান...' : 'পরামর্শ নিন'}
          </button>
        </form>

        {error && (
          <div className="luxury-border silk-glass animate-reveal rounded-[2.5rem] p-8 bg-red-500/10">
            <p className="text-xl font-serif italic leading-relaxed text-red-400">
              {error}
            </p>
          </div>
        )}

        {response && (
          <div className="luxury-border silk-glass animate-reveal rounded-[2.5rem] p-8">
            <p className="text-xl font-serif italic leading-relaxed text-bashudha-charcoal/70">
              "{response}"
            </p>
          </div>
        )}

        <button
          onClick={onClose}
          className="absolute right-8 top-8 p-3 text-bashudha-charcoal/20 transition-all hover:text-bashudha-charcoal"
        >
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
              strokeWidth={1}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
