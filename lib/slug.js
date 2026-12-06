// Heading ids: shared by the markdown renderer (ids on h2/h3) and the article's table of contents.
export function slugify(text) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

// Plain text of a markdown heading line, as react-markdown renders it (no **, _, `, links).
export function markdownToText(md) {
  return md
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*_`]/g, "")
    .trim();
}
