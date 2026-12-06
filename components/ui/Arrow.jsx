const Arrow = ({ direction = "right", className = "" }) => {
  const rotate = {
    right: "",
    left: "rotate-180",
    up: "-rotate-90",
    down: "rotate-90",
    "up-right": "-rotate-45",
  }[direction];

  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`arrow h-3.5 w-3.5 shrink-0 ${rotate} ${className}`}
      aria-hidden
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
};

export default Arrow;
