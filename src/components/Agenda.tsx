import { JSX } from "react";
import { AgendaSection } from "./AgendaView";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

export default function Agenda(): JSX.Element {
  return (
    <section id="agenda" style={{ background: "var(--off)", padding: "clamp(60px,8vw,100px) clamp(24px,5vw,80px)" }}>
      <div style={{ maxWidth: 1300, margin: "0 auto" }}>
        <Reveal><SectionLabel>Conference Schedule</SectionLabel></Reveal>
        <Reveal>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(26px,3vw,44px)", fontWeight: 800, color: "var(--text)", marginBottom: 32 }}>
            4-Day <span style={{ color: "var(--g)" }}>Agenda</span>
          </h2>
        </Reveal>
        <AgendaSection />
      </div>
    </section>
  );
}
