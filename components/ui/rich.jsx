// Marker highlight behind the key word of a title. It sweeps in once the title's words are in
// (timing in globals.css, .accent__svg path). pathLength="1" makes the sweep work for any length.
const Highlight = ({ children }) => (
  <span className="accent accent--hl">
    {children}
    <svg className="accent__svg" viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true">
      <path pathLength="1" d="M2 10.5 C 50 9, 120 11.5, 198 9.5" />
    </svg>
  </span>
);

// Tags available inside translated strings, e.g. "… <hl>tiennent en production</hl>."
// Keep the highlight to 1–3 words.
export const richTags = {
  em: (chunks) => <em>{chunks}</em>,
  hl: (chunks) => <Highlight>{chunks}</Highlight>,
};
