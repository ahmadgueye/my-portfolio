"use client";

import { Link } from "@i18n/routing";
import { useEffect, useRef, useState } from "react";
import Arrow from "../ui/Arrow";
import Reveal from "../ui/Reveal";

const GAP = 28; // px between the cursor and the preview
const EASE = 0.2; // how fast the preview catches up with the cursor (1 = instantly)

const isExternal = (href) => /^https?:\/\//.test(href);

// Row target: external site (new tab), internal page, or nothing (plain row, no arrow).
const RowLink = ({ href, onPointerEnter, children }) => {
  if (!href) return <div className="idx__link idx__link--static">{children}</div>;
  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="idx__link" onPointerEnter={onPointerEnter}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className="idx__link" onPointerEnter={onPointerEnter}>
      {children}
    </Link>
  );
};

// Archive as a list of rows. With a mouse, hovering a row shows its screenshot in a frame that
// follows the cursor. On touch screens each row has a small thumbnail instead (CSS only).
// Used on the home page (with a "more" row) and on the Work page (compact, one list per group).
export default function ArchiveIndex({ rows, more, compact = false }) {
  const previewRef = useRef(null);
  const motion = useRef({ x: 0, y: 0, tx: 0, ty: 0, placed: false, raf: 0 });
  const [active, setActive] = useState(-1);

  useEffect(() => {
    if (active < 0) return;
    const m = motion.current;
    const node = previewRef.current;
    const ease = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : EASE;

    const tick = () => {
      m.x += (m.tx - m.x) * ease;
      m.y += (m.ty - m.y) * ease;
      const w = node.offsetWidth;
      const h = node.offsetHeight;
      // Right of the cursor, or left of it when there's no room.
      const left = m.x + GAP + w > window.innerWidth - 16 ? m.x - GAP - w : m.x + GAP;
      // Centred on the cursor, but kept inside the viewport (below the header) near the edges.
      const top = Math.min(Math.max(m.y - h / 2, 80), window.innerHeight - h - 16);
      node.style.transform = `translate3d(${left}px, ${top}px, 0)`;
      m.raf = requestAnimationFrame(tick);
    };
    m.raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(m.raf);
  }, [active]);

  // Aim the preview at the pointer. Also called on enter: when the page scrolls under a still
  // mouse, the browser fires pointerenter on the new row but no pointermove, so without this the
  // preview would open at its last (or initial 0,0) position instead of at the cursor.
  const aim = (e) => {
    if (e.pointerType !== "mouse") return;
    const m = motion.current;
    m.tx = e.clientX;
    m.ty = e.clientY;
    if (!m.placed) {
      m.x = m.tx;
      m.y = m.ty;
      m.placed = true;
    }
  };

  const onRowEnter = (e, row, i) => {
    if (e.pointerType !== "mouse") return;
    aim(e);
    setActive(row.image ? i : -1);
  };

  const onPointerLeave = () => {
    motion.current.placed = false;
    setActive(-1);
  };

  return (
    <div className={`idx ${compact ? "idx--compact" : ""} ${active >= 0 ? "is-hovering" : ""}`}>
      <ul className="idx__list" onPointerMove={aim} onPointerLeave={onPointerLeave}>
        {rows.map((row, i) => (
          <Reveal as="li" key={row.name} delay={Math.min(i, 8) * 40} className={`idx__row ${active === i ? "is-active" : ""}`}>
            <RowLink
              href={row.href}
              onPointerEnter={(e) => onRowEnter(e, row, i)}
            >
              <span className={`idx__thumb ${row.image ? "" : "idx__thumb--none"}`}>
                {row.image && <img src={row.image} alt="" loading="lazy" decoding="async" />}
              </span>
              <span className="idx__name">{row.name}</span>
              {row.desc && <span className="idx__desc">{row.desc}</span>}
              <span className="idx__meta">{row.meta}</span>
              <Arrow
                direction={row.href && !isExternal(row.href) ? "right" : "up-right"}
                className={`idx__arrow ${row.href ? "" : "invisible"}`}
              />
            </RowLink>
          </Reveal>
        ))}
        {more && (
          <Reveal as="li" delay={rows.length * 40} className="idx__row idx__row--more">
            <Link href="/archive" className="idx__link" onPointerEnter={onPointerLeave}>
              <span className="idx__name">{more}</span>
              <Arrow className="idx__arrow" />
            </Link>
          </Reveal>
        )}
      </ul>

      <div ref={previewRef} className="idx__preview" aria-hidden="true">
        {rows.map((row, i) =>
          row.image ? (
          <img
            key={row.name}
            src={row.image}
            alt=""
            loading="lazy"
            decoding="async"
            className={active === i ? "is-active" : ""}
          />
          ) : null
        )}
      </div>
    </div>
  );
}
