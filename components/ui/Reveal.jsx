"use client";

import { useEffect, useRef, useState } from "react";

// Fades content in when it enters the viewport. Content is visible without JS.
// Adds "is-in" once the block is on screen: titles inside wait for it before their words
// rise and their accent draws (see .split-i in globals.css).
export default function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...props }) {
  const ref = useRef(null);
  const [state, setState] = useState("idle");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || rect.top < window.innerHeight * 0.92) {
      setState("in"); // already on screen: no fade, titles play right away
      return;
    }

    setState("hidden");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("visible");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const motionClass = {
    idle: "",
    in: "is-in",
    hidden: "reveal",
    visible: "reveal is-visible is-in",
  }[state];

  return (
    <Tag
      ref={ref}
      data-reveal=""
      className={`${motionClass} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...props}
    >
      {children}
    </Tag>
  );
}
