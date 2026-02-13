"use client";

import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";

interface CounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
}

export default function AnimatedCounter({
  end,
  duration = 2,
  suffix = "",
  prefix = "",
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasAnimated(true);
          const obj = { value: 0 };
          gsap.to(obj, {
            value: end,
            duration,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = `${prefix}${Math.floor(obj.value).toLocaleString()}${suffix}`;
            },
          });
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [end, duration, suffix, prefix, hasAnimated]);

  return (
    <span ref={ref}>
      {prefix}0{suffix}
    </span>
  );
}
