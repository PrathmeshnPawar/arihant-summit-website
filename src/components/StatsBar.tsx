"use client";

import { STATS } from "@/lib/data";
import { useScrollReveal, useCountUp } from "@/lib/hooks";
import type { Stat } from "@/lib/types";

function StatCell({ stat }: { stat: Stat }): JSX.Element {
  const [ref, vis] = useScrollReveal();
  const val = useCountUp(stat.n, vis);

  return (
    <div
      ref={ref}
      style={{
        flex: 1,
        textAlign: "center",
        padding: "clamp(20px,3vw,36px) 20px",
        borderRight: "1px solid rgba(52,179,80,.12)",
        opacity: vis ? 1 : 0,
        transition: "opacity .6s ease",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(32px,3.5vw,56px)",
          fontWeight: 800,
          color: "var(--g)",
          lineHeight: 1,
        }}
      >
        {val}
      </div>
      <div
        style={{
          fontSize: 12,
          letterSpacing: "1px",
          textTransform: "uppercase",
          color: "var(--muted)",
          marginTop: 6,
        }}
      >
        {stat.label}
      </div>
    </div>
  );
}

export default function StatsBar(): JSX.Element {
  return (
    <div
      style={{
        display: "flex",
        background: "var(--off)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        flexWrap: "wrap",
      }}
    >
      {STATS.map((s: Stat) => (
        <StatCell key={s.label} stat={s} />
      ))}
    </div>
  );
}
