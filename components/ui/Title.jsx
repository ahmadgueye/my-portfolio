import { splitTitle } from "./split";

// Title whose words rise one by one, then its accent (underline, circle, box, highlight) is drawn.
// Plays on load, or once its parent <Reveal> is on screen.
const Title = ({ as: Tag = "h2", className = "", children, style, ...props }) => {
  const { nodes, count } = splitTitle(children);

  return (
    <Tag className={className} style={{ "--words": count, ...style }} {...props}>
      {nodes}
    </Tag>
  );
};

export default Title;
