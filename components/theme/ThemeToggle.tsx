"use client";

import * as React from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

type ViewTransitionLike = {
  ready: Promise<void>;
  finished: Promise<void>;
};

type DocumentWithViewTransition = Document & {
  startViewTransition?: (
    updateCallback: () => void | Promise<void>
  ) => ViewTransitionLike;
};

let activeTransitionId = 0;
const WAVE_LAYER_ID = "mex-theme-wave";
const WAVE_RING_PEAK_RADIUS = 277.5; // 92.5% of 300px radius (.mex-theme-wave-ring)
const WAVE_DURATION_MS = 1150;
const WAVE_EASING = "cubic-bezier(0.45, 0.05, 0.2, 1)";

function createMexWaveLayer(x: number, y: number) {
  document.getElementById(WAVE_LAYER_ID)?.remove();

  const layer = document.createElement("div");
  layer.id = WAVE_LAYER_ID;
  layer.setAttribute("aria-hidden", "true");
  layer.className = "mex-theme-wave-layer";

  const ring = document.createElement("div");
  ring.className = "mex-theme-wave-ring";
  ring.style.left = `${x}px`;
  ring.style.top = `${y}px`;

  const flash = document.createElement("div");
  flash.className = "mex-theme-wave-flash";
  flash.style.left = `${x}px`;
  flash.style.top = `${y}px`;

  layer.appendChild(ring);
  layer.appendChild(flash);
  document.body.appendChild(layer);

  return { layer, ring, flash };
}

function animateMexWave(
  ring: HTMLDivElement,
  flash: HTMLDivElement,
  endRadius: number,
  nextTheme: "dark" | "light"
) {
  const peakOpacity = nextTheme === "dark" ? 0.95 : 0.88;
  const endScale = Math.max(1, endRadius / WAVE_RING_PEAK_RADIUS);
  const startRotation = nextTheme === "dark" ? 0 : 35;
  const endRotation = nextTheme === "dark" ? 45 : -10;

  ring.animate(
    [
      {
        transform: `translate(-50%, -50%) scale(0.02) rotate(${startRotation}deg)`,
        opacity: peakOpacity,
        offset: 0,
      },
      {
        opacity: peakOpacity,
        offset: 0.45,
      },
      {
        opacity: peakOpacity * 0.8,
        offset: 0.78,
      },
      {
        transform: `translate(-50%, -50%) scale(${endScale}) rotate(${endRotation}deg)`,
        opacity: 0,
        offset: 1,
      },
    ],
    {
      duration: WAVE_DURATION_MS,
      easing: WAVE_EASING,
      fill: "forwards",
    }
  );

  flash.animate(
    [
      {
        transform: "translate(-50%, -50%) scale(0.2)",
        opacity: nextTheme === "dark" ? 0.85 : 0.72,
      },
      {
        transform: "translate(-50%, -50%) scale(2.8)",
        opacity: 0,
      },
    ],
    {
      duration: 620,
      easing: WAVE_EASING,
      fill: "forwards",
    }
  );
}

function applyDomTheme(theme: "dark" | "light") {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (theme === "dark") {
    if (!root.classList.contains("dark")) root.classList.add("dark");
    if (root.classList.contains("light")) root.classList.remove("light");
    root.style.colorScheme = "dark";
  } else {
    if (root.classList.contains("dark")) root.classList.remove("dark");
    if (!root.classList.contains("light")) root.classList.add("light");
    root.style.colorScheme = "light";
  }
}

export function ThemeToggle() {
  const { setTheme } = useTheme();
  const [isDark, setIsDark] = React.useState(true);

  React.useEffect(() => {
    const root = document.documentElement;
    const stored = window.localStorage.getItem("theme");
    const initialTheme: "dark" | "light" =
      stored === "light" ? "light" : "dark";

    applyDomTheme(initialTheme);
    setIsDark(initialTheme === "dark");

    const observer = new MutationObserver(() => {
      const saved = window.localStorage.getItem("theme");
      if (saved === "light" && !root.classList.contains("light")) {
        applyDomTheme("light");
        setIsDark(false);
        return;
      }
      if (saved === "dark" && !root.classList.contains("dark")) {
        applyDomTheme("dark");
        setIsDark(true);
        return;
      }
      setIsDark(!root.classList.contains("light"));
    });
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });

    return () => observer.disconnect();
  }, []);

  const handleToggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const currentlyDark = !root.classList.contains("light");
    const nextTheme: "dark" | "light" = currentlyDark ? "light" : "dark";

    const commitTheme = () => {
      try {
        window.localStorage.setItem("theme", nextTheme);
      } catch {
        // ignore storage errors
      }
      applyDomTheme(nextTheme);
      flushSync(() => {
        setIsDark(nextTheme === "dark");
      });
      setTheme(nextTheme);
    };

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      commitTheme();
      return;
    }

    const transitionId = ++activeTransitionId;
    const doc = document as DocumentWithViewTransition;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    if (typeof doc.startViewTransition === "function") {
      root.setAttribute("data-theme-transition", "view");

      let waveNodes: ReturnType<typeof createMexWaveLayer> | null = null;

      const transition = doc.startViewTransition(() => {
        waveNodes = createMexWaveLayer(x, y);
        commitTheme();
      });

      transition.ready
        .then(() => {
          root.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: WAVE_DURATION_MS,
              easing: WAVE_EASING,
              pseudoElement: "::view-transition-new(root)",
            }
          );

          if (waveNodes) {
            animateMexWave(
              waveNodes.ring,
              waveNodes.flash,
              endRadius,
              nextTheme
            );
          }
        })
        .catch(() => {
          // Ignore if a newer transition superseded this one
        });

      transition.finished.finally(() => {
        if (activeTransitionId === transitionId) {
          document.getElementById(WAVE_LAYER_ID)?.remove();
          root.removeAttribute("data-theme-transition");
        }
      });

      return;
    }

    // Fallback smooth color crossfade + MEX spectrum wave for browsers without View Transitions API
    root.setAttribute("data-theme-transition", "fallback");
    const waveNodes = createMexWaveLayer(x, y);
    commitTheme();
    animateMexWave(waveNodes.ring, waveNodes.flash, endRadius, nextTheme);
    window.setTimeout(() => {
      if (activeTransitionId === transitionId) {
        document.getElementById(WAVE_LAYER_ID)?.remove();
        root.removeAttribute("data-theme-transition");
      }
    }, WAVE_DURATION_MS + 40);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="group relative w-10 h-10 rounded-xl flex items-center justify-center border border-border/80 bg-card/70 hover:bg-muted/80 hover:border-brand-cyan/60 active:scale-90 text-foreground transition-all duration-300 focus-visible:ring-2 focus-visible:ring-brand-cyan cursor-pointer overflow-hidden"
    >
      <span className="relative w-4 h-4 flex items-center justify-center">
        <Sun
          data-theme-toggle-icon=""
          aria-hidden="true"
          className={`absolute w-4 h-4 text-amber-400 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isDark
              ? "rotate-0 scale-100 opacity-100 group-hover:rotate-45"
              : "rotate-90 scale-0 opacity-0"
          }`}
        />
        <Moon
          data-theme-toggle-icon=""
          aria-hidden="true"
          className={`absolute w-4 h-4 text-brand-blue transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isDark
              ? "-rotate-90 scale-0 opacity-0"
              : "rotate-0 scale-100 opacity-100 group-hover:-rotate-12"
          }`}
        />
      </span>
    </button>
  );
}
