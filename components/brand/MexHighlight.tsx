"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type MexColorTone = "magenta" | "violet" | "blue" | "cyan" | "gradient";

type Subscriber = (highlighted: boolean) => void;

// Shared singleton IntersectionObserver so all highlights across a page
// use a single browser observer and cascade smoothly when entering together.
const subscribers = new Map<Element, Subscriber>();
const pendingTimers = new Map<Element, number>();
let sharedObserver: IntersectionObserver | null = null;

function clearPendingTimer(el: Element) {
  const existing = pendingTimers.get(el);
  if (existing !== undefined) {
    window.clearTimeout(existing);
    pendingTimers.delete(el);
  }
}

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        let enterIndex = 0;

        for (const entry of entries) {
          const cb = subscribers.get(entry.target);
          if (!cb) continue;

          if (entry.isIntersecting) {
            clearPendingTimer(entry.target);
            const delay = Math.min(enterIndex * 95, 380);
            enterIndex += 1;

            if (delay === 0) {
              cb(true);
            } else {
              const timerId = window.setTimeout(() => {
                pendingTimers.delete(entry.target);
                cb(true);
              }, delay);
              pendingTimers.set(entry.target, timerId);
            }
          } else if (entry.boundingClientRect.top > window.innerHeight * 0.85) {
            // Reset only when scrolled back above the element so scrolling down replays the highlight
            clearPendingTimer(entry.target);
            cb(false);
          }
        }
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -8% 0px",
      }
    );
  }
  return sharedObserver;
}

export function MexHighlight({
  tone = "cyan",
  pill = false,
  className,
  children,
}: {
  tone?: MexColorTone;
  pill?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [highlighted, setHighlighted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setHighlighted(true);
      return;
    }

    const observer = getSharedObserver();
    if (!observer) {
      setHighlighted(true);
      return;
    }

    subscribers.set(el, setHighlighted);
    observer.observe(el);

    return () => {
      clearPendingTimer(el);
      subscribers.delete(el);
      observer.unobserve(el);
    };
  }, []);

  if (pill) {
    return (
      <span
        ref={ref}
        data-highlighted={highlighted ? "true" : "false"}
        className={cn(
          "mex-pill-reveal",
          `mex-pill-${tone}`,
          "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-wide",
          className
        )}
      >
        {children}
      </span>
    );
  }

  if (tone === "gradient") {
    return (
      <span
        ref={ref}
        data-highlighted={highlighted ? "true" : "false"}
        className={cn("mex-hl-gradient-reveal font-bold", className)}
      >
        {children}
      </span>
    );
  }

  return (
    <span
      ref={ref}
      data-highlighted={highlighted ? "true" : "false"}
      className={cn("mex-hl-inline-wrap", `mex-hl-wrap-${tone}`, className)}
    >
      <span className={cn("mex-hl-inline-text", `mex-hl-text-${tone}`)}>
        {children}
      </span>
    </span>
  );
}
