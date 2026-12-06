"use client";

import { Link } from "@i18n/routing";
import { useRef, useState } from "react";
import Arrow from "../ui/Arrow";
import useScrollProgress from "../ui/useScrollProgress";

// Hand-written → AI: a line fills up as the page scrolls, and each project lights up once the
// line reaches it. Horizontal on desktop, vertical on mobile. Without JS everything is shown.
export default function MethodTimeline({ items, cta }) {
  const ref = useRef(null);
  const itemRefs = useRef([]);
  const [reached, setReached] = useState(-1);
  const live = reached >= 0;

  useScrollProgress(
    ref,
    (p, el) => {
      el.style.setProperty("--p", p);
      // An item is reached when the fill passes its dot.
      const horizontal = getComputedStyle(el).getPropertyValue("--axis").trim() === "x";
      const size = horizontal ? el.offsetWidth : el.offsetHeight;
      let count = 0;
      itemRefs.current.forEach((item) => {
        if (!item) return;
        const pos = horizontal ? item.offsetLeft : item.offsetTop;
        if (p * size >= pos - 2) count += 1;
      });
      setReached(Math.max(0, count - 1));
    },
    { start: 0.75, end: 0.55 }
  );

  return (
    <ol ref={ref} className={`evo ${live ? "is-live" : ""}`}>
      <span className="evo__line" aria-hidden="true">
        <span className="evo__fill" />
      </span>
      {items.map((item, i) => (
        <li
          key={item.key}
          ref={(el) => (itemRefs.current[i] = el)}
          className={`evo__item ${!live || i <= reached ? "is-on" : ""}`}
        >
          <span className="evo__dot" aria-hidden="true" />
          <p className={`eyebrow ${item.today ? "eyebrow-accent" : ""}`}>{item.era}</p>
          <h3 className="mt-3 text-3xl font-medium tracking-tight md:text-4xl">{item.project}</h3>
          <p className="mt-3 max-w-sm leading-relaxed text-muted">{item.text}</p>
          <Link href={`/projects/${item.slug}`} className="link-arrow mt-4">
            {cta}
            <Arrow />
          </Link>
        </li>
      ))}
    </ol>
  );
}
