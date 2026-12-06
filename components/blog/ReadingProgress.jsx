"use client";

import { useEffect, useRef } from "react";

// Thin bar under the header that fills as the article body is read.
export default function ReadingProgress({ targetId }) {
  const ref = useRef(null);

  useEffect(() => {
    const target = document.getElementById(targetId);
    const bar = ref.current;
    if (!target || !bar) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = target.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.6;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 1;
      bar.style.transform = `scaleX(${p})`;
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
  }, [targetId]);

  return (
    <div className="read-progress" aria-hidden="true">
      <span ref={ref} />
    </div>
  );
}
