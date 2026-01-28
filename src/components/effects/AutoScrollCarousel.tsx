'use client';

import React, { useState } from 'react';
import { useAutoScroll } from '@/src/components/hooks/useAutoScroll';

interface AutoScrollCarouselProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
}

export function AutoScrollCarousel({
  children,
  className = '',
  speed = 1,
}: AutoScrollCarouselProps) {
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useAutoScroll(isHovered, speed);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`no-scrollbar flex w-full items-center gap-0 overflow-x-auto transition-all duration-300 ${className}`}
    >
      {children}
    </div>
  );
}
