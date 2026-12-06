"use client";

import { Link } from "@i18n/routing";
import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import Arrow from "../ui/Arrow";
import Reveal from "../ui/Reveal";

// Desktop: the names stay in place (sticky) while the previews scroll by on the right; the
// preview crossing the middle of the screen lights up its name. Clicking a name scrolls to it.
// Mobile: the title and the cards sit in a block that sticks to the screen while the page scroll
// slides the cards sideways. Without JS or with reduced motion, it stays a plain swipe carousel.
// `head` (the section heading) is rendered in both layouts; CSS shows one of them.

const Proof = ({ item, proofLabel }) => (
  <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
    <span className="eyebrow text-[var(--faint)]">{proofLabel}</span>
    {item.proof.map((p) => (
      <Link key={p.slug} href={`/projects/${p.slug}`} className="link-arrow caps__proof">
        {p.name}
        <Arrow />
      </Link>
    ))}
  </p>
);

const Media = ({ item }) => (
  <div className="caps__media">
    <img src={item.image} alt="" loading="lazy" decoding="async" />
  </div>
);

// Which element of `nodes` is in view, given an IntersectionObserver setup.
function useInView(nodes, options, enabledQuery) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const media = window.matchMedia(enabledQuery);
    let observer;
    const start = () => {
      observer?.disconnect();
      if (!media.matches) return;
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setIndex(nodes.current.indexOf(entry.target));
        });
      }, options());
      nodes.current.forEach((node) => node && observer.observe(node));
    };
    start();
    media.addEventListener("change", start);
    return () => {
      observer?.disconnect();
      media.removeEventListener("change", start);
    };
  }, [nodes, options, enabledQuery]);

  return [index, setIndex];
}

const desktopOptions = () => ({ rootMargin: "-50% 0px -50% 0px" });

export default function CapabilitiesTabs({ head, items, proofLabel }) {
  const panes = useRef([]);
  const cards = useRef([]);
  const track = useRef(null);
  const lenis = useLenis();

  const [active, setActive] = useInView(panes, desktopOptions, "(min-width: 900px)");
  const mobile = useRef(null);
  const [card, setCard] = useState(0);
  const [pinned, setPinned] = useState(false);

  // Pinned mode only on small screens, with motion allowed.
  useEffect(() => {
    const small = window.matchMedia("(max-width: 899px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPinned(small.matches && !reduced.matches);
    update();
    small.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      small.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  // Pinned: the page scroll inside the block (its extra height) maps to a sideways shift.
  useEffect(() => {
    const wrap = mobile.current;
    const tr = track.current;
    if (!pinned) {
      wrap.style.height = "";
      tr.style.transform = "";
      return;
    }
    let shift = 0;
    let frame = 0;
    const measure = () => {
      const last = cards.current[cards.current.length - 1];
      const pad = parseFloat(getComputedStyle(tr).paddingRight);
      shift = Math.max(0, last.offsetLeft + last.offsetWidth + pad - tr.clientWidth);
      wrap.style.height = `calc(100svh + ${shift}px)`;
    };
    const update = () => {
      frame = 0;
      const total = wrap.offsetHeight - window.innerHeight;
      const progress = total > 0 ? Math.min(1, Math.max(0, -wrap.getBoundingClientRect().top / total)) : 0;
      tr.style.transform = `translate3d(${-progress * shift}px, 0, 0)`;
      setCard(Math.round(progress * (items.length - 1)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      update();
    };
    onResize();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [pinned, items.length]);

  // Swipe mode: the card mostly in view is the current one.
  useEffect(() => {
    if (pinned) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCard(cards.current.indexOf(entry.target));
        });
      },
      { root: track.current, threshold: 0.6 }
    );
    cards.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [pinned]);

  const scrollToPane = (i) => {
    setActive(i);
    const rect = panes.current[i].getBoundingClientRect();
    const top = rect.top + window.scrollY - (window.innerHeight - rect.height) / 2;
    if (lenis) lenis.scrollTo(top);
    else window.scrollTo({ top, behavior: "smooth" });
  };

  const scrollToCard = (i) => {
    if (pinned) {
      const wrap = mobile.current;
      const total = wrap.offsetHeight - window.innerHeight;
      const top = wrap.getBoundingClientRect().top + window.scrollY + (total * i) / (items.length - 1);
      if (lenis) lenis.scrollTo(top);
      else window.scrollTo({ top, behavior: "smooth" });
      return;
    }
    const el = cards.current[i];
    track.current.scrollTo({ left: el.offsetLeft - track.current.firstChild.offsetLeft, behavior: "smooth" });
  };

  return (
    <>
      <div className="caps__head">{head}</div>
      <Reveal className="caps">
        <ul className="caps__list">
          {items.map((item, i) => (
            <li key={item.key}>
              <button
                type="button"
                className="caps__tab"
                aria-current={active === i}
                onClick={() => scrollToPane(i)}
              >
                {item.title}
                <Arrow />
              </button>
            </li>
          ))}
        </ul>

        <div className="caps__panel">
          {items.map((item, i) => (
            <div
              key={item.key}
              ref={(el) => (panes.current[i] = el)}
              className={`caps__pane flex flex-col gap-5 ${active === i ? "is-active" : ""}`}
            >
              <Media item={item} />
              <p className="max-w-xl text-lg leading-relaxed text-muted">{item.text}</p>
              <Proof item={item} proofLabel={proofLabel} />
            </div>
          ))}
        </div>
      </Reveal>

      <div ref={mobile} className={`caps__mobile ${pinned ? "caps__mobile--pinned" : ""}`}>
        <div className="caps__sticky">
          {head}
          <div ref={track} className="caps__track">
            {items.map((item, i) => (
              <article key={item.key} ref={(el) => (cards.current[i] = el)} className="caps__card flex flex-col gap-4">
                <Media item={item} />
                <h3 className="mt-1 text-3xl font-medium tracking-tight">{item.title}</h3>
                <p className="leading-relaxed text-muted">{item.text}</p>
                <Proof item={item} proofLabel={proofLabel} />
              </article>
            ))}
          </div>
          <div className="caps__dots">
            {items.map((item, i) => (
              <button
                key={item.key}
                type="button"
                className="caps__dot"
                aria-current={card === i}
                aria-label={item.title}
                onClick={() => scrollToCard(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
