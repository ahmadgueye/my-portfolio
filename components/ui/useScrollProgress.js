"use client";

import { useEffect } from "react";

// Calls onProgress(p, el) on scroll, p going from 0 (element top at `start` × viewport height)
// to 1 (element bottom at `end` × viewport height). With reduced motion, calls it once with 1.
// The element is passed in because ref.current can already be null when a last frame runs:
// on client navigation React detaches refs before it runs this effect's cleanup.
export default function useScrollProgress(ref, onProgress, { start = 0.85, end = 0.45 } = {}) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onProgress(1, el);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!el.isConnected) return; // page is changing, the element is gone
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const distance = (start - end) * vh + rect.height;
      const p = Math.min(1, Math.max(0, (start * vh - rect.top) / distance));
      onProgress(p, el);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
    // onProgress is expected to be stable (it only writes to refs, state setters or the DOM)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, start, end]);
}
