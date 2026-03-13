"use client";

import { REGISTER_URL } from "@/lib/data";
import { JSX } from "react";

export default function CTA(): JSX.Element {
  return (
    <section
      id="register"
      style={{
        background: "linear-gradient(135deg,var(--dark) 0%,var(--dark2) 100%)",
        padding: "clamp(60px,8vw,100px) clamp(24px,5vw,80px)",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Grid texture */}
      <div style={{ position: "absolute", inset: 0, opacity: .03, backgroundImage: "linear-gradient(var(--g) 1px,transparent 1px),linear-gradient(90deg,var(--g) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />

      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ fontSize: 10, letterSpacing: "3px", textTransform: "uppercase", color: "var(--g1)", fontWeight: 700, marginBottom: 16, justifyContent: "center", display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ display: "inline-block", width: 20, height: 2, background: "var(--g1)" }} />
          Secure Your Access
        </div>

        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(26px,3.5vw,52px)", fontWeight: 800, color: "var(--white)", marginBottom: 14 }}>
          Join <span style={{ color: "var(--g1)" }}>Bharat Connect</span> 2026
        </h2>

        <p style={{ color: "rgba(255,255,255,.55)", fontSize: 15, maxWidth: 560, margin: "0 auto 36px", lineHeight: 1.65 }}>
          78+ companies. 9 sectors. 4 days. Register now to receive your personalised Zoom webinar links and pre-conference research packs from Arihant Capital.
        </p>

        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <a
            href={REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: "var(--o)", color: "#fff", padding: "16px 36px", borderRadius: "var(--r)", fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, letterSpacing: ".8px", textTransform: "uppercase", textDecoration: "none", boxShadow: "0 4px 20px rgba(246,146,0,.4)", transition: "transform .2s,box-shadow .2s" }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(246,146,0,.5)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(246,146,0,.4)"; }}
          >
            Register for Free →
          </a>
          <a
            href="mailto:research@arihantcapital.com"
            style={{ border: "1px solid rgba(255,255,255,.15)", color: "rgba(255,255,255,.6)", padding: "16px 36px", borderRadius: "var(--r)", fontSize: 13, fontWeight: 500, textDecoration: "none", transition: "border-color .2s,color .2s" }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,.35)"; e.currentTarget.style.color = "rgba(255,255,255,.9)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,.15)"; e.currentTarget.style.color = "rgba(255,255,255,.6)"; }}
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
