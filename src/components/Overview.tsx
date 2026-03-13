import { REGISTER_URL } from "@/lib/data";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

const overviewItems = [
  { l: "Dates",     hi: "06, 09–11",      rest: " March 2026",       sub: undefined },
  { l: "Format",    hi: "Virtual",         rest: " · Zoom Webinar",   sub: undefined },
  { l: "Timing",    hi: "10:00 AM",        rest: " onwards daily",    sub: undefined },
  { l: "RSVP",      hi: "Abhishek Jain",   rest: "",                  sub: "+91-9920869996" },
  { l: "Organiser", hi: "Arihant Capital", rest: "",                  sub: "SEBI: INH000002764" },
];

export default function Overview(): JSX.Element {
  return (
    <section
      id="overview"
      style={{
        padding: "clamp(60px,8vw,120px) clamp(24px,5vw,100px)",
        maxWidth: 1400,
        margin: "0 auto",
      }}
    >
      <Reveal><SectionLabel>Conference Overview</SectionLabel></Reveal>
      <Reveal>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px,3vw,48px)", fontWeight: 800, color: "var(--text)", marginBottom: 40 }}>
          A Platform for <span style={{ color: "var(--g)" }}>Rising Stars</span>
        </h2>
      </Reveal>

      <div style={{ display: "grid", gridTemplateColumns: "1fr clamp(260px,28%,380px)", gap: "clamp(32px,5vw,80px)", alignItems: "start" }}>
        <Reveal dir="left">
          <p style={{ color: "var(--text2)", lineHeight: 1.75, marginBottom: 20, fontSize: 15 }}>
            The <strong>Bharat Connect Conference: Rising Stars 2026</strong> is Arihant Capital&apos;s flagship virtual investor conference — connecting 78+ of India&apos;s most promising emerging companies with institutional investors, fund managers, and wealth advisors across four curated days.
          </p>
          <p style={{ color: "var(--text2)", lineHeight: 1.75, marginBottom: 20, fontSize: 15 }}>
            Backed by Arihant Capital&apos;s SEBI-registered research team, each company presents directly to a targeted audience of qualified investors through dedicated Zoom webinar sessions, ensuring unmatched access and actionable insight.
          </p>
          <p style={{ color: "var(--text2)", lineHeight: 1.75, fontSize: 15 }}>
            Spanning Healthcare, Technology, Infrastructure, Energy, Manufacturing, Consumer, Logistics, Agriculture, and Finance — this is where India&apos;s next generation of market leaders meet the investors who will back them.
          </p>
        </Reveal>

        {/* Sidebar info card */}
        <div style={{ background: "var(--off)", border: "1px solid var(--border)", borderRadius: 12, padding: 28, position: "sticky", top: 90 }}>
          {overviewItems.map((item, i) => (
            <div key={i} style={{ borderBottom: "1px solid var(--border)", paddingBottom: 14, marginBottom: 14 }}>
              <div style={{ fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase", color: "var(--muted)", marginBottom: 3 }}>{item.l}</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text)" }}>
                <span style={{ color: "var(--g)" }}>{item.hi}</span>{item.rest}
                {item.sub && (
                  <small style={{ display: "block", fontSize: 11, color: "var(--muted)", fontWeight: 400, marginTop: 1 }}>{item.sub}</small>
                )}
              </div>
            </div>
          ))}
          <a
            href={REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "block", textAlign: "center", background: "var(--o)", color: "#fff", padding: "12px 20px", borderRadius: "var(--r)", fontFamily: "var(--font-display)", fontSize: 12, fontWeight: 700, letterSpacing: ".8px", textTransform: "uppercase", textDecoration: "none", marginTop: 4 }}
          >
            Register for Free →
          </a>
        </div>
      </div>
    </section>
  );
}
