"use client";

import { useEffect, useRef } from "react";

/**
 * A hairline down the left edge that fills as the page scrolls, with a bead
 * riding the end of it.
 *
 * Progress is written straight to a CSS variable from a rAF-batched scroll
 * listener, so scrolling never costs a React render. Decorative and
 * aria-hidden: the same information is already in the scrollbar.
 *
 * Hidden below the large breakpoint, where the margin it lives in does not
 * exist.
 */
export default function ScrollRail() {
  const railRef = useRef(null);

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      el.style.setProperty(
        "--rail",
        Math.min(1, Math.max(0, progress)).toFixed(4),
      );
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={railRef} className="scroll-rail" aria-hidden="true">
      <span className="scroll-rail-fill" />
      <span className="scroll-rail-bead" />
    </div>
  );
}
