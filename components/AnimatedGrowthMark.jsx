// Uses the same decorative mark and motion classes as the home-page eyebrows.
export default function AnimatedGrowthMark() {
  return (
    <span className="eyebrow-anim" aria-hidden="true">
      <svg viewBox="0 0 18 18" fill="none">
        <path
          d="M2 15.5h14"
          stroke="#47dfa0"
          strokeWidth={1}
          strokeLinecap="round"
          opacity=".5"
        />
        <rect
          className="hero-badge-bar hero-badge-bar-one"
          x={3}
          y={10}
          width="2.6"
          height="4.5"
          rx="0.9"
          fill="#bdff4a"
        />
        <rect
          className="hero-badge-bar hero-badge-bar-two"
          x="7.2"
          y="7.5"
          width="2.6"
          height={7}
          rx="0.9"
          fill="#47dfa0"
        />
        <rect
          className="hero-badge-bar hero-badge-bar-three"
          x="11.4"
          y={5}
          width="2.6"
          height="9.5"
          rx="0.9"
          fill="#bdff4a"
          opacity=".7"
        />
        <path
          className="hero-badge-trend"
          pathLength={30}
          d="m2.5 8.5 3-2.4 2.8 1.7 5-4.5"
          stroke="#bdff4a"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          className="hero-badge-signal"
          cx="13.3"
          cy="3.3"
          r="1.1"
          fill="#47dfa0"
        />
      </svg>
    </span>
  );
}
