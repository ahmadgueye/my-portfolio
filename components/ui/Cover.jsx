// Screenshots sit in a browser frame (or a plain print for photos) on a tinted stage,
// so every cover reads as one family whatever the source. Without an image: a typographic poster.
const Cover = ({ name, image, label, tint, priority = false, frame = "browser" }) => {
  const style = tint ? { "--poster-tint": tint } : undefined;

  if (image) {
    return (
      <div className="cover-stage" style={style}>
        <div className={`cover-frame cover-frame--${frame}`}>
          {frame === "browser" && (
            <div className="cover-frame__bar" aria-hidden>
              <i />
              <i />
              <i />
            </div>
          )}
          <img src={image} alt={name} loading={priority ? "eager" : "lazy"} decoding="async" />
        </div>
      </div>
    );
  }

  return (
    <div className="cover-poster" style={style} aria-hidden>
      <div className="cover-poster__grid" />
      <div className="cover-poster__inner">
        <span className="eyebrow">{label}</span>
        <span className="cover-poster__name">{name}</span>
      </div>
    </div>
  );
};

export default Cover;
