interface ContactIconProps {
  icon: 'phone' | 'location';
  label: string;
  value: string;
}

export function ContactIcon({ icon, label, value }: ContactIconProps) {
  return (
    <div className="group flex cursor-pointer items-center gap-6">
      <div className="luxury-border silk-glass flex h-14 w-14 items-center justify-center rounded-xl transition-all duration-500 group-hover:bg-bashudha-gold group-hover:text-white">
        {icon === 'phone' && (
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
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
            />
          </svg>
        )}
        {icon === 'location' && (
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
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
          </svg>
        )}
      </div>
      <div>
        <h4 className="mb-0.5 text-[12px] font-bold uppercase tracking-[0.4em] text-white/30">
          {label}
        </h4>
        <p className="text-2xl font-serif font-bold text-white">{value}</p>
      </div>
    </div>
  );
}
