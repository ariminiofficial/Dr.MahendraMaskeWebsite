import React, { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  value: string;
  durationMs?: number;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ value, durationMs = 1100 }) => {
  const match = value.match(/^(\d+)(.*)$/);
  const hasMatch = Boolean(match);
  const targetNumber = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : '';

  const [displayNum, setDisplayNum] = useState(targetNumber);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!hasMatch) return;
    setDisplayNum(targetNumber);
  }, [targetNumber, hasMatch]);

  useEffect(() => {
    if (!match) return;
    const node = ref.current;
    if (!node || hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasAnimated(true);
          const start = performance.now();
          const step = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(1, elapsed / durationMs);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayNum(Math.round(targetNumber * eased));
            if (progress < 1) {
              requestAnimationFrame(step);
            }
          };
          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [durationMs, hasAnimated, match, targetNumber]);

  if (!match) {
    return <span>{value}</span>;
  }

  return (
    <span ref={ref}>
      {displayNum}
      {suffix}
    </span>
  );
};
