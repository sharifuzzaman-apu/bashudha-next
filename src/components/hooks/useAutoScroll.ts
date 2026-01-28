'use client';

import { useEffect, useRef, useState } from 'react';

export function useAutoScroll(isHovered: boolean, speed: number = 1) {
  const containerRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);

  useEffect(() => {
    let animationFrame: number;

    const scroll = () => {
      if (containerRef.current && !isHovered) {
        posRef.current += speed;
        const resetPoint = containerRef.current.scrollWidth / 3;
        if (posRef.current >= resetPoint) {
          posRef.current = 0;
        }
        containerRef.current.scrollLeft = posRef.current;
      }
      animationFrame = requestAnimationFrame(scroll);
    };

    animationFrame = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationFrame);
  }, [isHovered, speed]);

  return containerRef;
}
