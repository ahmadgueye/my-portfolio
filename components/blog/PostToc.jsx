"use client";

import { useLenis } from "lenis/react";
import { useEffect, useState } from "react";

// Sticky table of contents (desktop): highlights the section being read, click scrolls to it.
export default function PostToc({ headings, label }) {
  const [active, setActive] = useState(headings[0]?.id);
  const lenis = useLenis();

  useEffect(() => {
    const nodes = headings.map((h) => document.getElementById(h.id)).filter(Boolean);
    if (!nodes.length) return;
    let frame = 0;
    // Current section: the last heading that has passed the upper third of the screen.
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.33;
      let current = nodes[0].id;
      nodes.forEach((n) => {
        if (n.getBoundingClientRect().top <= line) current = n.id;
      });
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [headings]);

  const go = (e, id) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(el, { offset: -96 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 96, behavior: "smooth" });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <nav className="toc" aria-label={label}>
      <p className="eyebrow mb-4">{label}</p>
      <ol>
        {headings.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              onClick={(e) => go(e, h.id)}
              className={`toc__link ${active === h.id ? "is-active" : ""}`}
              aria-current={active === h.id ? "true" : undefined}
            >
              {h.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
