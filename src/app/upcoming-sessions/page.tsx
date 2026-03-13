import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import UpcomingSessionsView from "@/components/UpcomingSessionView";
import { JSX } from "react";

export const metadata: Metadata = {
  title: "Upcoming Sessions — Bharat Connect Conference Rising Stars 2026 | Arihant Capital",
  description:
    "Browse and register for upcoming virtual sessions at Bharat Connect Conference: Rising Stars 2026. 78+ companies across 9 sectors — live countdowns, sector filters, and direct Zoom registration.",
};

export default function UpcomingSessionsPage(): JSX.Element {
  return (
    <>
      <Nav />

      {/* ── PAGE HERO ── */}
      <div style={{
        background: "linear-gradient(135deg, var(--dark) 0%, var(--dark2) 100%)",
        padding: "clamp(100px,12vw,160px) clamp(24px,5vw,80px) clamp(48px,6vw,80px)",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Grid texture */}
        <div style={{
          position: "absolute", inset: 0, opacity: .03,
          backgroundImage: "linear-gradient(var(--g) 1px,transparent 1px),linear-gradient(90deg,var(--g) 1px,transparent 1px)",
          backgroundSize: "60px 60px", pointerEvents: "none",
        }} />

        <div style={{ position: "relative", zIndex: 1, maxWidth: 1300, margin: "0 auto" }}>
          {/* Breadcrumb */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
            <a
              href="/"
              style={{ color: "rgba(255,255,255,.4)", fontSize: 13, textDecoration: "none" }}
            >
              Home
            </a>
            <span style={{ color: "rgba(255,255,255,.2)", fontSize: 13 }}>/</span>
            <span style={{ color: "var(--g1)", fontSize: 13, fontWeight: 500 }}>Upcoming Sessions</span>
          </div>

          {/* Label */}
          <div style={{
            fontSize: 10, letterSpacing: "3px", textTransform: "uppercase",
            color: "var(--g1)", fontWeight: 700, marginBottom: 16,
            display: "flex", alignItems: "center", gap: 10,
          }}>
            <span style={{ display: "inline-block", width: 20, height: 2, background: "var(--g1)" }} />
            Live Countdown · Virtual Sessions
          </div>

          <h1 style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(32px,4vw,60px)",
            fontWeight: 800, color: "var(--white)",
            lineHeight: 1.1, marginBottom: 16,
          }}>
            Upcoming <span style={{ color: "var(--g1)" }}>Sessions</span>
          </h1>

          <p style={{
            color: "rgba(255,255,255,.55)",
            fontSize: "clamp(14px,1.1vw,17px)",
            maxWidth: 560, lineHeight: 1.65, marginBottom: 32,
          }}>
            78+ companies presenting across 4 days — 06, 09–11 March 2026. Filter by sector or day,
            track live countdowns, and register for free via Zoom.
          </p>

          {/* CTA row */}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a
              href="https://forms.arihantcapital.com/bharat-connect"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                background: "var(--o)", color: "#fff",
                padding: "12px 24px", borderRadius: "var(--r)",
                fontFamily: "var(--font-display)", fontSize: 12, fontWeight: 700,
                letterSpacing: ".8px", textTransform: "uppercase",
                textDecoration: "none", boxShadow: "0 4px 16px rgba(246,146,0,.35)",
              }}
            >
              Register for Free →
            </a>
            <a
              href="/agenda"
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                border: "1px solid rgba(255,255,255,.2)",
                color: "rgba(255,255,255,.7)",
                padding: "12px 24px", borderRadius: "var(--r)",
                fontSize: 13, fontWeight: 500, textDecoration: "none",
              }}
            >
              Full Agenda ↗
            </a>
          </div>
        </div>
      </div>

      {/* ── CLIENT VIEW (stats + filters + session list) ── */}
      <UpcomingSessionsView />

      {/* ── BOTTOM CTA ── */}
      <section style={{
        background: "var(--dark)",
        padding: "clamp(48px,6vw,72px) clamp(24px,5vw,80px)",
        textAlign: "center",
      }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <h2 style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(22px,2.5vw,36px)",
            fontWeight: 800, color: "var(--white)", marginBottom: 12,
          }}>
            Don&apos;t Miss a <span style={{ color: "var(--g1)" }}>Session</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,.5)", fontSize: 14, marginBottom: 28, lineHeight: 1.65 }}>
            Register once and receive personalised Zoom links for every session you wish to attend
            — across all 4 days and 9 sectors.
          </p>
          <a
            href="https://forms.arihantcapital.com/bharat-connect"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              background: "var(--o)", color: "#fff",
              padding: "14px 36px", borderRadius: "var(--r)",
              fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700,
              letterSpacing: ".8px", textTransform: "uppercase",
              textDecoration: "none", boxShadow: "0 4px 20px rgba(246,146,0,.4)",
            }}
          >
            Register for Free →
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}