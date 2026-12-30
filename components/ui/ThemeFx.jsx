"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";

/**
 * What the theme switch looks like.
 *
 * Going dark, the page burns down: embers lift off the bottom edge and a
 * wash of smoke drifts up through them. Going light, it snows. Either way
 * it is over in a little over a second and leaves nothing behind.
 *
 * Mounted at the layout rather than inside the toggle on purpose. The
 * navbar is transformed when it hides and shows, and a transformed
 * ancestor makes `position: fixed` resolve against that ancestor instead of
 * the viewport - so a full-screen effect rendered from inside the button
 * would be trapped in the header.
 *
 * Every particle's position and timing comes from its index, not from
 * Math.random: the server and the client agree, and the same switch always
 * looks the same.
 */

/** How long the whole effect lasts; matches the longest animation in CSS. */
const RUN_MS = 1500;

const EMBERS = 26;
const SMOKE = 7;
const FLAKES = 38;

/** Deterministic pseudo-random in [0, 1) from an integer. */
function noise(i, salt) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/** Embers rising, with smoke behind them. */
function Burn() {
  return (
    <>
      {Array.from({ length: SMOKE }, (_, i) => (
        <span
          key={`s${i}`}
          className="fx-smoke"
          style={{
            left: `${(i / SMOKE) * 100 + noise(i, 1) * 10}%`,
            width: `${26 + noise(i, 2) * 26}vmin`,
            animationDelay: `${noise(i, 3) * 260}ms`,
            animationDuration: `${1100 + noise(i, 4) * 400}ms`,
          }}
        />
      ))}
      {Array.from({ length: EMBERS }, (_, i) => (
        <span
          key={`e${i}`}
          className="fx-ember"
          style={{
            left: `${noise(i, 5) * 100}%`,
            "--drift": `${(noise(i, 6) - 0.5) * 120}px`,
            "--size": `${2 + noise(i, 7) * 4}px`,
            animationDelay: `${noise(i, 8) * 420}ms`,
            animationDuration: `${900 + noise(i, 9) * 500}ms`,
          }}
        />
      ))}
    </>
  );
}

/** Snow, falling and swaying. */
function Snow() {
  return (
    <>
      {Array.from({ length: FLAKES }, (_, i) => (
        <span
          key={`f${i}`}
          className="fx-flake"
          style={{
            left: `${noise(i, 11) * 100}%`,
            "--drift": `${(noise(i, 12) - 0.5) * 140}px`,
            "--size": `${2 + noise(i, 13) * 5}px`,
            animationDelay: `${noise(i, 14) * 500}ms`,
            animationDuration: `${1000 + noise(i, 15) * 480}ms`,
          }}
        />
      ))}
    </>
  );
}

export default function ThemeFx() {
  const { resolvedTheme } = useTheme();
  const previous = useRef(null);
  const [burst, setBurst] = useState(null);

  useEffect(() => {
    if (!resolvedTheme) return;

    // The first resolved value is the theme the page loaded in, not a switch.
    if (previous.current === null) {
      previous.current = resolvedTheme;
      return;
    }
    if (previous.current === resolvedTheme) return;
    previous.current = resolvedTheme;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setBurst(resolvedTheme);
    const timer = window.setTimeout(() => setBurst(null), RUN_MS);
    return () => window.clearTimeout(timer);
  }, [resolvedTheme]);

  if (!burst) return null;

  return (
    <div className="theme-fx" data-mode={burst} aria-hidden="true">
      {burst === "dark" ? <Burn /> : <Snow />}
    </div>
  );
}
