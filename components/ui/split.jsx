import { cloneElement, isValidElement } from "react";

// Wraps every word of a title in a mask so the words can rise one after the other.
// Works on rich content (strings, <em>, accents): elements are kept, their text is split.
// Only regular spaces separate words, so a no-break space keeps "idée ?" together.
export function splitTitle(children) {
  let index = 0;

  const walk = (node, key) => {
    if (typeof node === "string" || typeof node === "number") {
      return String(node)
        .split(/([ \t\n]+)/)
        .map((part, k) => {
          if (!part) return null;
          if (/^[ \t\n]+$/.test(part)) return part;
          const i = index++;
          return (
            <span className="split-w" key={`${key}-${k}`}>
              <span className="split-i" style={{ "--i": i }}>
                {part}
              </span>
            </span>
          );
        });
    }
    if (Array.isArray(node)) return node.map((child, k) => walk(child, `${key}.${k}`));
    if (isValidElement(node) && node.props?.children != null) {
      return cloneElement(node, { key: node.key ?? key }, walk(node.props.children, `${key}c`));
    }
    return node;
  };

  const nodes = walk(children, "w");
  return { nodes, count: index };
}
