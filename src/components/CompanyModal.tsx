"use client";

import { useEffect, useCallback, JSX } from "react";
import type { SectorCompany } from "@/lib/types";
import { REGISTER_URL } from "@/lib/data";

interface CompanyModalProps {
  company: SectorCompany;
  sector: string;
  accent: string;
  onClose: () => void;
}

export default function CompanyModal({ company, sector, accent, onClose }: CompanyModalProps): JSX.Element {
  const handleKey = useCallback(
    (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [handleKey]);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "fixed", inset: 0, zIndex: 900,
          background: "rgba(5,15,8,.7)",
          backdropFilter: "blur(6px)",
          animation: "fadeIn .2s ease both",
        }}
      />

      {/* Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={company.name}
        style={{
          position: "fixed", inset: 0, zIndex: 901,
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: "clamp(16px,4vw,48px)",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            pointerEvents: "auto",
            width: "100%", maxWidth: 500,
            background: "var(--white)",
            borderRadius: 16,
            overflow: "hidden",
            boxShadow: "0 32px 80px rgba(0,0,0,.22), 0 0 0 1px rgba(0,0,0,.06)",
            animation: "modalIn .28s cubic-bezier(.34,1.4,.64,1) both",
          }}
        >
          {/* Header band */}
          <div style={{
            background: `linear-gradient(135deg, ${accent}18 0%, ${accent}08 100%)`,
            borderBottom: `1px solid ${accent}20`,
            padding: "28px 28px 24px",
            position: "relative",
          }}>
            {/* Close */}
            <button
              onClick={onClose}
              aria-label="Close"
              style={{
                position: "absolute", top: 16, right: 16,
                width: 32, height: 32, borderRadius: "50%",
                border: "1px solid rgba(0,0,0,.1)",
                background: "rgba(255,255,255,.8)",
                cursor: "pointer", fontSize: 18, lineHeight: 1,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#666", transition: "background .15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#fff")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,.8)")}
            >
              ×
            </button>

            {/* Sector badge */}
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              background: `${accent}15`, border: `1px solid ${accent}30`,
              color: accent, borderRadius: 20,
              fontSize: 10, fontWeight: 700, letterSpacing: "1.5px",
              textTransform: "uppercase", padding: "4px 10px",
              marginBottom: 14,
            }}>
              {sector}
            </div>

            <h2 style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(20px,2vw,26px)",
              fontWeight: 800, color: "var(--text)",
              lineHeight: 1.2, marginBottom: 8,
            }}>
              {company.name}
            </h2>

            {company.time && (
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 6,
                fontSize: 12, color: "var(--text2)", fontWeight: 500,
              }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, display: "inline-block", flexShrink: 0 }} />
                Presenting: <strong style={{ color: "var(--text)", marginLeft: 4 }}>{company.time}</strong>
              </div>
            )}
          </div>

          {/* Body */}
          <div style={{ padding: "24px 28px 28px" }}>
            <p style={{ color: "var(--text2)", fontSize: 13, lineHeight: 1.75, marginBottom: 24 }}>
              {(company as any).description ??
                `${company.name} is presenting at Bharat Connect Conference: Rising Stars 2026. Register to attend the live Zoom session and gain access to pre-conference research packs prepared by Arihant Capital's analyst team.`}
            </p>

            {/* Info grid */}
            <div style={{
              display: "grid", gridTemplateColumns: "1fr 1fr",
              gap: 10, marginBottom: 24,
            }}>
              {[
                { label: "Sector",  value: sector },
                { label: "Session", value: company.time ?? "See agenda" },
                { label: "Format",  value: "Virtual · Zoom" },
                { label: "Access",  value: "Free Registration" },
              ].map(({ label, value }) => (
                <div key={label} style={{
                  background: "#f8f9f7",
                  borderRadius: 10, padding: "12px 14px",
                  border: "1px solid var(--border)",
                }}>
                  <div style={{ fontSize: 10, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "1px", fontWeight: 600, marginBottom: 3 }}>{label}</div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text)" }}>{value}</div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div style={{ display: "flex", gap: 10 }}>
              <a
                href={REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  flex: 1, textAlign: "center",
                  background: accent, color: "#fff",
                  padding: "12px 20px", borderRadius: "var(--r)",
                  fontFamily: "var(--font-display)",
                  fontSize: 11, fontWeight: 700, letterSpacing: ".8px",
                  textTransform: "uppercase", textDecoration: "none",
                  boxShadow: `0 4px 16px ${accent}35`,
                  transition: "transform .15s, box-shadow .15s",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 8px 24px ${accent}45`; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = `0 4px 16px ${accent}35`; }}
              >
                Register for Free →
              </a>
              {company.url && (
                <a
                  href={company.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    padding: "12px 16px", borderRadius: "var(--r)",
                    border: "1px solid var(--border)",
                    fontSize: 12, fontWeight: 500,
                    color: "var(--text2)", textDecoration: "none",
                    transition: "border-color .15s, color .15s",
                    whiteSpace: "nowrap",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = accent; e.currentTarget.style.color = accent; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text2)"; }}
                >
                  Website ↗
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn  { from { opacity: 0 } to { opacity: 1 } }
        @keyframes modalIn {
          from { opacity: 0; transform: scale(.93) translateY(14px) }
          to   { opacity: 1; transform: scale(1)   translateY(0)    }
        }
      `}</style>
    </>
  );
}