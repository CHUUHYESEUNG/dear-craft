'use client';

import { useRef, useEffect, ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  from?: 'bottom' | 'top' | 'left' | 'right';
  className?: string;
}

export function ScrollReveal({
  children,
  delay = 0,
  duration = 1,
  from = 'bottom',
  className = '',
}: ScrollRevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!elementRef.current) return;

    const element = elementRef.current;

    // 시작 위치 설정
    const startProps: Record<string, any> = {
      opacity: 0,
    };

    switch (from) {
      case 'bottom':
        startProps.y = 60;
        break;
      case 'top':
        startProps.y = -60;
        break;
      case 'left':
        startProps.x = -60;
        break;
      case 'right':
        startProps.x = 60;
        break;
    }

    gsap.set(element, startProps);

    // 스크롤 트리거 애니메이션
    gsap.to(element, {
      opacity: 1,
      x: 0,
      y: 0,
      duration,
      delay,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
        end: 'top 15%',
        toggleActions: 'play none none none',
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [delay, duration, from]);

  return (
    <div ref={elementRef} className={className}>
      {children}
    </div>
  );
}
