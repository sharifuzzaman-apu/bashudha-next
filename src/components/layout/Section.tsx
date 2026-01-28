import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  fullWidth?: boolean;
  withBorder?: boolean;
}

export function Section({
  children,
  id,
  className = '',
  fullWidth = false,
  withBorder = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`section-fade relative py-16 ${
        fullWidth ? 'w-full' : 'mx-auto max-w-[1300px] px-10'
      } ${withBorder ? 'border-y border-white/[0.02]' : ''} ${className}`}
    >
      {children}
    </section>
  );
}
