import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { AgendaView } from "@/components/AgendaView";
import { REGISTER_URL, SECTORS, SECTOR_COLORS } from "@/lib/data";
import { JSX } from "react";

export const metadata: Metadata = {
  title:
    "Full Agenda — Bharat Connect Conference Rising Stars 2026 | Arihant Capital",
  description:
    "Complete 4-day schedule for Bharat Connect Conference: Rising Stars 2026. 78+ companies across 9 sectors — Healthcare, Technology, Infrastructure, Energy, Manufacturing and more.",
};

export default function AgendaPage(): JSX.Element {
  return (
    <>
      <Nav />

      {/* ── PAGE HERO ── */}
      <div
        style={{
          background:
            "linear-gradient(135deg, var(--dark) 0%, var(--dark2) 100%)",
          padding:
            "clamp(100px,12vw,160px) clamp(24px,5vw,80px) clamp(48px,6vw,80px)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Grid texture */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.03,
            backgroundImage:
              "linear-gradient(var(--g) 1px,transparent 1px),linear-gradient(90deg,var(--g) 1px,transparent 1px)",
            backgroundSize: "60px 60px",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 1,
            maxWidth: 1300,
            margin: "0 auto",
          }}
        >
          {/* Breadcrumb */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 20,
            }}
          >
            <Link href="/" className="nav-home">
              Home
            </Link>
            <span style={{ color: "rgba(255,255,255,.2)", fontSize: 13 }}>
              /
            </span>
            <span style={{ color: "var(--g1)", fontSize: 13, fontWeight: 500 }}>
              Agenda
            </span>
          </div>

          <div
            style={{
              fontSize: 10,
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "var(--g1)",
              fontWeight: 700,
              marginBottom: 16,
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <span
              style={{
                display: "inline-block",
                width: 20,
                height: 2,
                background: "var(--g1)",
              }}
            />
            Conference Schedule
          </div>

          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(32px,4vw,60px)",
              fontWeight: 800,
              color: "var(--white)",
              lineHeight: 1.1,
              marginBottom: 16,
            }}
          >
            Full 4-Day <span style={{ color: "var(--g1)" }}>Agenda</span>
          </h1>
          <p
            style={{
              color: "rgba(255,255,255,.55)",
              fontSize: "clamp(14px,1.1vw,17px)",
              fontFamily:"Futura PT,sans-serif",
              maxWidth: 560,
              lineHeight: 1.65,
              marginBottom: 32,
            }}
          >
            78+ companies presenting across 4 days — 06, 09–11 March 2026. All
            sessions are virtual via Zoom, starting 10:00 AM daily.
          </p>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a
              href={REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-register"
            >
              Register for Free →
            </a>
            <a href="#schedule" className="btn-schedule">
              View Schedule →
            </a>
          </div>
        </div>
      </div>

      {/* ── SECTOR FILTER STRIP ── */}
      <div
        style={{
          background: "var(--white)",
          borderBottom: "1px solid var(--border)",
          padding: "0 clamp(24px,5vw,80px)",
          overflowX: "auto",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: 6,
            maxWidth: 1300,
            margin: "0 auto",
            padding: "14px 0",
            width: "max-content",
            minWidth: "100%",
          }}
        >
          <span
            style={{
              fontSize: 11,
              color: "var(--muted)",
              textTransform: "uppercase",
              letterSpacing: "1px",
              fontWeight: 600,
              alignSelf: "center",
              marginRight: 8,
              whiteSpace: "nowrap",
            }}
          >
            Sectors:
          </span>
          {SECTORS.map((s, i) => (
            <span
              key={i}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                padding: "5px 12px",
                borderRadius: 20,
                background: `${s.accent}10`,
                border: `1px solid ${s.accent}25`,
                color: s.accent,
                fontSize: 11,
                fontWeight: 600,
                whiteSpace: "nowrap",
              }}
            >
              {s.icon} {s.name}
              <span
                style={{
                  background: s.accent,
                  color: "#fff",
                  borderRadius: 10,
                  padding: "1px 6px",
                  fontSize: 10,
                }}
              >
                {s.count}
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* ── MAIN SCHEDULE ── */}
      <main
        id="schedule"
        style={{
          background: "var(--off)",
          padding: "clamp(48px,6vw,80px) clamp(24px,5vw,80px)",
        }}
      >
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>
          <AgendaView />
        </div>
      </main>

      {/* ── SECTOR LEGEND ── */}
      <section
        style={{
          background: "var(--white)",
          padding: "clamp(48px,6vw,80px) clamp(24px,5vw,80px)",
          borderTop: "1px solid var(--border)",
        }}
      >
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>
          <div
            style={{
              fontSize: 10,
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "var(--g)",
              fontWeight: 700,
              marginBottom: 20,
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <span
              style={{
                display: "inline-block",
                width: 20,
                height: 2,
                background: "var(--g)",
              }}
            />
            Sector Key
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {Object.entries(SECTOR_COLORS).map(([sector, color]) => (
              <div
                key={sector}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "6px 14px",
                  background: `${color}08`,
                  border: `1px solid ${color}20`,
                  borderRadius: 20,
                }}
              >
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: color,
                    flexShrink: 0,
                  }}
                />
                <span style={{ fontSize: 12, fontWeight: 600, color }}>
                  {sector}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section
        style={{
          background: "var(--dark)",
          padding: "clamp(48px,6vw,72px) clamp(24px,5vw,80px)",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(22px,2.5vw,36px)",
              fontWeight: 800,
              color: "var(--white)",
              marginBottom: 12,
            }}
          >
            Ready to <span style={{ color: "var(--g1)" }}>Register?</span>
          </h2>
          <p
            style={{
              color: "rgba(255,255,255,.5)",
              fontSize: 14,
              marginBottom: 28,
              lineHeight: 1.65,
            }}
          >
            Register once and get Zoom links for all sessions you wish to attend
            across all 4 days.
          </p>
          <a
            href={REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-register-large"
          >
            Register for Free →
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}
