import { ReactNode } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

interface ScrollAnimationWrapperProps {
  children: ReactNode;
  animation?: 'fade-in' | 'slide-up' | 'slide-in-left' | 'slide-in-right' | 'scale-in';
  delay?: number;
  className?: string;
}

export function ScrollAnimationWrapper({
  children,
  animation = 'slide-up',
  delay = 0,
  className = '',
}: ScrollAnimationWrapperProps) {
  const { ref, isVisible } = useScrollAnimation({
    threshold: 0.1,
    triggerOnce: true,
  });

  const staggerClass = delay > 0 ? `stagger-${Math.min(delay, 8)}` : '';

  return (
    <div
      ref={ref}
      className={`${animation} ${isVisible ? 'visible' : ''} ${staggerClass} ${className}`}
    >
      {children}
    </div>
  );
}
