import { LOGOS, logoSize } from "@lib/logos";

const COPIES = 3; // track scrolls by 1/3: each copy only needs to cover half the viewport

const Group = ({ logos, hidden }) => (
  <ul className="marquee__group" aria-hidden={hidden || undefined}>
    {logos.map((logo) => (
      <li key={logo.src} className="marquee__item">
        <span
          role={hidden ? undefined : "img"}
          aria-label={hidden ? undefined : logo.name}
          title={logo.name}
          className="logo-mark"
          style={{
            ...logoSize(logo.ratio, 46, 42),
            WebkitMaskImage: `url(${logo.src})`,
            maskImage: `url(${logo.src})`,
          }}
        />
      </li>
    ))}
  </ul>
);

const Row = ({ logos, reverse }) => (
  <div className="marquee">
    <div className={`marquee__track ${reverse ? "marquee__track--reverse" : ""}`}>
      {Array.from({ length: COPIES }, (_, i) => (
        <Group key={i} logos={logos} hidden={i > 0} />
      ))}
    </div>
  </div>
);

// Two rows with different logos, scrolling in opposite directions.
const LogoMarquee = () => {
  const rowA = LOGOS.filter((_, i) => i % 2 === 0);
  const rowB = LOGOS.filter((_, i) => i % 2 === 1);

  return (
    <div className="flex flex-col gap-5">
      <Row logos={rowA} />
      <Row logos={rowB} reverse />
    </div>
  );
};

export default LogoMarquee;
