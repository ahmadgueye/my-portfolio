import Reveal from "./Reveal";
import { splitTitle } from "./split";

// Section heading: eyebrow above the title. The title's words rise once the block is on screen,
// then the highlight draws, then the intro and action follow.
const SectionHead = ({ eyebrow, title, intro, action, as: Heading = "h2" }) => {
  const { nodes, count } = splitTitle(title);

  return (
    <Reveal className="section-head" style={{ "--words": count }}>
      <p className="eyebrow">{eyebrow}</p>
      <Heading className="h-section max-w-3xl">{nodes}</Heading>
      {intro && <p className="lead split-follow max-w-2xl">{intro}</p>}
      {action && <div className="split-follow">{action}</div>}
    </Reveal>
  );
};

export default SectionHead;
