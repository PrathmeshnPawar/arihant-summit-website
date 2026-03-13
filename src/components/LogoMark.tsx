interface LogoMarkProps {
  size?: number;
}

export default function LogoMark({ size = 36 }: LogoMarkProps): JSX.Element {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 8,
        background: "linear-gradient(135deg,var(--g),var(--g2))",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <svg viewBox="0 0 24 24" fill="none" width={size * 0.55} height={size * 0.55}>
        <path
          d="M12 2L4 7V17L12 22L20 17V7L12 2Z"
          stroke="white"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M8 14L12 8L16 14"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="9.5" y1="12" x2="14.5" y2="12"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
