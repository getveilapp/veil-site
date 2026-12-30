"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/** Eased wheel and trackpad scrolling. Touch keeps the phone's own scrolling;
 *  reduced motion keeps the browser's. In-page # links glide and respect scroll-margin. */
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.1 });
    // Back/forward mid-glide: drop the glide so the browser's saved position wins.
    const halt = () => (lenis.stop(), lenis.start());
    addEventListener("popstate", halt);
    return () => (removeEventListener("popstate", halt), lenis.destroy());
  }, []);
  return null;
}
