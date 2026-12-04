import {
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ *
 * Scroll-driven motion primitives.
 * Transform/opacity only, rAF-throttled, reduced-motion aware.
 * ------------------------------------------------------------------ */

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Motion amplitude factor — smaller on phones, zero when reduced motion is on. */
function amplitude() {
  if (typeof window === "undefined") return 1;
  if (prefersReducedMotion()) return 0;
  return window.innerWidth < 768 ? 0.55 : 1;
}

/**
 * Runs `apply` on every scroll/resize frame with the raw window scroll
 * position, the viewport height and the current amplitude factor.
 */
function useScrollFrame(apply: (scrollY: number, vh: number, amp: number) => void) {
  const applyRef = useRef(apply);
  applyRef.current = apply;

  useEffect(() => {
    let frame = 0;
    const run = () => {
      frame = 0;
      applyRef.current(window.scrollY, window.innerHeight, amplitude());
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(run);
    };
    run();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
}

/** Progress 0 → 1 while an element travels through the viewport. */
function elementProgress(el: HTMLElement, vh: number) {
  const rect = el.getBoundingClientRect();
  return clamp((vh - rect.top) / (vh + rect.height));
}

/* ----------------------------- hero scene ----------------------------- */

/** Hero media: gentle scale + slow vertical drift over the first ~85vh. */
export function useHeroMedia<T extends HTMLElement>(): RefObject<T | null> {
  const ref = useRef<T>(null);
  useScrollFrame((y, vh, amp) => {
    const el = ref.current;
    if (!el) return;
    const p = clamp(y / (vh * 0.85));
    el.style.transform = `translate3d(0, ${(p * 34 * amp).toFixed(2)}px, 0) scale(${(
      1 + p * 0.055 * (amp || 0)
    ).toFixed(4)})`;
  });
  return ref;
}

/** Hero copy: lifts slightly and fades as the scene is left behind. */
export function useHeroText<T extends HTMLElement>(): RefObject<T | null> {
  const ref = useRef<T>(null);
  useScrollFrame((y, vh, amp) => {
    const el = ref.current;
    if (!el) return;
    const p = clamp(y / (vh * 0.8));
    el.style.transform = `translate3d(0, ${(-p * 44 * amp).toFixed(2)}px, 0)`;
    el.style.opacity = amp === 0 ? "1" : (1 - p * 0.68).toFixed(3);
  });
  return ref;
}

/** Hero overlay: the dark gradient settles in as the page is scrolled. */
export function useHeroOverlay<T extends HTMLElement>(): RefObject<T | null> {
  const ref = useRef<T>(null);
  useScrollFrame((y, vh, amp) => {
    const el = ref.current;
    if (!el) return;
    if (amp === 0) {
      el.style.opacity = "1";
      return;
    }
    const p = clamp(y / (vh * 0.85));
    el.style.opacity = (0.72 + p * 0.28).toFixed(3);
  });
  return ref;
}

/* ------------------------------ parallax ------------------------------ */

/**
 * Moves (and optionally scales) its content at a different rate than the
 * page as it crosses the viewport — depth without any pinning.
 */
export function Parallax({
  children,
  className,
  from = 22,
  to = -22,
  scaleFrom = 1,
  scaleTo = 1,
}: {
  children: ReactNode;
  className?: string;
  from?: number;
  to?: number;
  scaleFrom?: number;
  scaleTo?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollFrame((_y, vh, amp) => {
    const el = ref.current;
    if (!el) return;
    if (amp === 0) {
      el.style.transform = "none";
      return;
    }
    const p = elementProgress(el, vh);
    const shift = lerp(from, to, p) * amp;
    const scale = lerp(scaleFrom, scaleTo, p);
    el.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
  });

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}

/* --------------------------- clip-mask reveal -------------------------- */

/** Subtle clip-mask + settle reveal, triggered once on enter. */
export function MaskReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          node.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -6%", threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("mask-reveal", className)}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

/* ---------------------------- progress rail --------------------------- */

/** Hairline rail that advances as the section scrolls through the viewport. */
export function ProgressRail({ className }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useScrollFrame((_y, vh) => {
    const el = ref.current;
    if (!el?.parentElement) return;
    const rect = el.parentElement.getBoundingClientRect();
    const p = clamp((vh * 0.82 - rect.top) / (rect.height + vh * 0.3));
    el.style.transform = `scaleX(${Math.max(0.02, p).toFixed(4)})`;
  });

  return (
    <span
      aria-hidden
      className={cn("relative block h-px w-full overflow-hidden bg-border", className)}
    >
      <span
        ref={ref}
        className="absolute inset-0 block origin-left bg-foreground/45 transition-transform duration-200 ease-out"
      />
    </span>
  );
}
