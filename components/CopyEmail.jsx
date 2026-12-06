"use client";

import { useState } from "react";

export default function CopyEmail({ email, label, copiedLabel }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button type="button" onClick={copy} className="btn btn-ghost" aria-live="polite">
      <span className="mono text-[0.8rem]">{email}</span>
      <span className="eyebrow">{copied ? copiedLabel : label}</span>
    </button>
  );
}
