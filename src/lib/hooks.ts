"use client";

import { useState, useEffect, useRef } from "react";

// React 19: useRef for DOM elements no longer requires `| null` in the type —
// refs are now always nullable by default. We keep the explicit type for clarity.

export function useScrollReveal(): [React.RefObject<HTMLDivElement | null>, boolean] {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return [ref, visible];
}

export function useCountUp(target: string, trigger: boolean): string {
  const [val, setVal] = useState<number>(0);

  useEffect(() => {
    if (!trigger) return;
    const num = parseInt(target.replace(/[^0-9]/g, ""), 10);
    if (!num) return;
    let current = 0;
    const dur = 1800;
    const step = 16;
    const inc = num / (dur / step);
    const timer = setInterval(() => {
      current = Math.min(current + inc, num);
      setVal(Math.floor(current));
      if (current >= num) clearInterval(timer);
    }, step);
    return () => clearInterval(timer);
  }, [trigger, target]);

  const suffix = target.replace(/[0-9]/g, "");
  return val > 0 ? `${val}${suffix}` : "0";
}

export function useScrolled(threshold = 30): boolean {
  const [scrolled, setScrolled] = useState<boolean>(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, [threshold]);
  return scrolled;
}
