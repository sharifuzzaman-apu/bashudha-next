import React from 'react';

interface StickySidebarProps {
  children: React.ReactNode;
  position?: 'left' | 'right';
  className?: string;
}

export function StickySidebar({
  children,
  position = 'right',
  className = '',
}: StickySidebarProps) {
  const positionClass =
    position === 'left'
      ? 'lg:order-1 lg:w-1/4'
      : 'order-1 text-right lg:order-2 lg:w-1/4';

  return (
    <div className={`${positionClass} ${className}`}>
      <div className="sticky top-48">{children}</div>
    </div>
  );
}
