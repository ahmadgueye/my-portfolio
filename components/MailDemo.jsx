"use client";

import { useEffect, useRef, useState } from "react";

const TYPE_MS = 34; // per character
const HOLD_MS = 1300; // pause once the message is written
const SEND_MS = 450; // button pressed
const SENT_MS = 1700; // "sent" state before the next message

// Decorative mail composer next to the contact title: a message types itself, gets sent,
// then the next one starts. Runs only while on screen; static with reduced motion.
export default function MailDemo({ email, labels, messages }) {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);
  const [chars, setChars] = useState(0);
  const [phase, setPhase] = useState("typing"); // typing | hold | sending | sent
  const [running, setRunning] = useState(false);
  const [still, setStill] = useState(false);

  const message = messages[index];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      setChars(messages[0].body.length);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setRunning(entry.isIntersecting), {
      threshold: 0.4,
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [messages]);

  useEffect(() => {
    if (!running || still) return;
    let timer;
    if (phase === "typing") {
      if (chars < message.body.length) {
        const ch = message.body[chars - 1];
        const pause = ch === "," || ch === "." ? 180 : 0; // breathe after punctuation
        timer = setTimeout(() => setChars((c) => c + 1), TYPE_MS + pause + Math.random() * 30);
      } else {
        timer = setTimeout(() => setPhase("sending"), HOLD_MS);
      }
    } else if (phase === "sending") {
      timer = setTimeout(() => setPhase("sent"), SEND_MS);
    } else if (phase === "sent") {
      timer = setTimeout(() => {
        setIndex((i) => (i + 1) % messages.length);
        setChars(0);
        setPhase("typing");
      }, SENT_MS);
    }
    return () => clearTimeout(timer);
  }, [running, still, phase, chars, message, messages.length]);

  return (
    <div ref={ref} className={`mail ${phase === "sent" ? "is-sent" : ""}`} aria-hidden="true">
      <div className="mail__bar">
        <span className="mail__dots">
          <i />
          <i />
          <i />
        </span>
        <span>{labels.title}</span>
      </div>

      <div className="mail__row">
        <span className="mail__label">{labels.to}</span>
        <span className="mono text-[0.8rem]">{email}</span>
      </div>
      <div className="mail__row">
        <span className="mail__label">{labels.subject}</span>
        <span key={index} className="mail__subject">
          {message.subject}
        </span>
      </div>

      <p className="mail__body">
        {message.body.slice(0, chars)}
        {!still && phase !== "sent" && <span className="mail__caret" />}
      </p>

      <div className="mail__foot">
        <span className={`mail__send ${phase === "sending" ? "is-pressed" : ""}`}>
          {labels.send}
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
            <path d="M2.5 8 13.5 2.5 10 13.5 7.5 8.5Z" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="mail__sent">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {labels.sent}
        </span>
      </div>
    </div>
  );
}
