import { ReactNode, CSSProperties } from "react";

interface SectionLabelProps {
  children: ReactNode;
  light?: boolean;
  style?: CSSProperties;
}

export default function SectionLabel({
  children,
  light = false,
  style,
}: SectionLabelProps): JSX.Element {
  return (
    <div
      style={{
        fontSize: 10,
        letterSpacing: "3px",
        textTransform: "uppercase",
        color: light ? "var(--g1)" : "var(--g)",
        fontWeight: 700,
        marginBottom: 12,
        display: "flex",
        alignItems: "center",
        gap: 10,
        ...style,
      }}
    >
      <span
        style={{
          display: "inline-block",
          width: 20,
          height: 2,
          background: light ? "var(--g1)" : "var(--g)",
          flexShrink: 0,
        }}
      />
      {children}
    </div>
  );
}
