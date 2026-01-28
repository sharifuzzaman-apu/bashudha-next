interface SectionTitleProps {
  label: string;
  title: string;
  description?: string;
}

export function SectionTitle({ label, title, description }: SectionTitleProps) {
  return (
    <div className="space-y-2">
      <span className="block text-[11px] font-bold uppercase tracking-[0.6em] text-bashudha-gold">
        {label}
      </span>
      <h3 className="text-6xl font-serif font-bold leading-none tracking-tighter text-white">
        {title}
      </h3>
      {description && (
        <p className="mt-6 max-w-sm text-base font-light italic leading-relaxed tracking-tight text-white/20">
          {description}
        </p>
      )}
    </div>
  );
}
