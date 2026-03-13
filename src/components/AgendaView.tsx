"use client";

import { JSX, useState } from "react";
import Link from "next/link";
import { DAY1_AGENDA, DAYS, REGISTER_URL, SECTOR_COLORS } from "@/lib/data";
import type { AgendaItem, DayTab } from "@/lib/types";

// ─── CARD ────────────────────────────────────────────────────────────────────

export function AgendaCard({ item }: { item: AgendaItem }) {
  const color = SECTOR_COLORS[item.sector] ?? "#34b350";

  return (
    <div className="agenda-card" style={{ borderLeftColor: color }}>
      <span className="agenda-number">{item.num}</span>

      <div className="agenda-content">
        <div className="agenda-title">{item.name}</div>

        <span
          className="agenda-sector"
          style={{
            background: `${color}15`,
            color: color,
          }}
        >
          {item.icon} {item.sector}
        </span>
      </div>

      <div className="agenda-right">
        <span className="agenda-time">{item.time}</span>

        <a
          href={REGISTER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="agenda-register"
        >
          Register →
        </a>
      </div>
    </div>
  );
}

// ─── DAY CONTENT ─────────────────────────────────────────────────────────────

function DayContent({ dayId }: { dayId: string }): JSX.Element {
  const timeBlocks = [...new Set(DAY1_AGENDA.map((c: AgendaItem) => c.time))];

  if (dayId === "d1") {
    return (
      <div>
        {timeBlocks.map((time: string) => {
          const cards = DAY1_AGENDA.filter((c: AgendaItem) => c.time === time);
          return (
            <div key={time} style={{ marginBottom: 32 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  marginBottom: 16,
                }}
              >
                <span
                  style={{
                    background: "var(--dark)",
                    color: "var(--g1)",
                    padding: "5px 16px",
                    borderRadius: 20,
                    fontFamily: "var(--font-display)",
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  {time}
                </span>
                <div
                  style={{ flex: 1, height: 1, background: "var(--border)" }}
                />
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))",
                  gap: 12,
                }}
              >
                {cards.map((c: AgendaItem, i: number) => (
                  <AgendaCard key={i} item={c} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  const day = DAYS.find((d: DayTab) => d.id === dayId);
  return (
    <div
      style={{
        background: "var(--white)",
        border: "1px solid var(--border)",
        borderRadius: 12,
        padding: "clamp(40px,6vw,80px) 40px",
        textAlign: "center",
      }}
    >
      <div style={{ fontSize: 32, marginBottom: 16 }}>📅</div>
      <p
        style={{
          fontFamily: "var(--font-display)",
          fontSize: 20,
          fontWeight: 700,
          color: "var(--text)",
          marginBottom: 8,
        }}
      >
        {day?.label} · {day?.date} March 2026
      </p>
      <p style={{ color: "var(--text2)", marginBottom: 24 }}>
        Sessions to be announced. Contact the organiser to pre-register.
      </p>
      <a
        href={REGISTER_URL}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "inline-block",
          background: "var(--o)",
          color: "#fff",
          padding: "12px 28px",
          borderRadius: "var(--r)",
          fontFamily: "var(--font-display)",
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: ".8px",
          textTransform: "uppercase",
          textDecoration: "none",
        }}
      >
        Pre-Register →
      </a>
    </div>
  );
}

// ─── FULL AGENDA VIEW (used by /agenda page) ─────────────────────────────────

export function AgendaView(): JSX.Element {
  const [activeDay, setActiveDay] = useState<string>("d1");

  return (
    <div>
      

      {/* Day tabs */}
      <DayTabs activeDay={activeDay} setActiveDay={setActiveDay} />

      {/* Content */}
      <DayContent dayId={activeDay} />
    </div>
  );
}

// ─── COMPACT AGENDA SECTION (used on home page) ───────────────────────────────

export function AgendaSection(): JSX.Element {
  const [activeDay, setActiveDay] = useState<string>("d1");

  // Show only first 6 cards on home page
  const previewCards = DAY1_AGENDA.slice(0, 6);

  return (
    <div>
      <DayTabs activeDay={activeDay} setActiveDay={setActiveDay} />

      {activeDay === "d1" ? (
        <div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))",
              gap: 12,
              marginBottom: 28,
            }}
          >
            {previewCards.map((c: AgendaItem, i: number) => (
              <AgendaCard key={i} item={c} />
            ))}
          </div>
          <div style={{ textAlign: "center", paddingTop: 8 }}>
            <Link href="/agenda" className="agenda-full-btn">
              View Full Schedule — All {DAY1_AGENDA.length}+ Sessions →
            </Link>
          </div>
        </div>
      ) : (
        <div
          style={{
            background: "var(--white)",
            border: "1px solid var(--border)",
            borderRadius: 12,
            padding: "40px",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 32, marginBottom: 16 }}>📅</div>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 18,
              fontWeight: 700,
              color: "var(--text)",
              marginBottom: 8,
            }}
          >
            {DAYS.find((d: DayTab) => d.id === activeDay)?.label} ·{" "}
            {DAYS.find((d: DayTab) => d.id === activeDay)?.date} March 2026
          </p>
          <p style={{ color: "var(--text2)", marginBottom: 24 }}>
            Sessions to be announced.
          </p>
          <Link
            href="/agenda"
            style={{
              display: "inline-block",
              background: "var(--g)",
              color: "#fff",
              padding: "12px 28px",
              borderRadius: "var(--r)",
              fontFamily: "var(--font-display)",
              fontSize: 12,
              fontWeight: 700,
              textTransform: "uppercase",
              textDecoration: "none",
            }}
          >
            View Full Schedule →
          </Link>
        </div>
      )}
    </div>
  );
}

// ─── SHARED DAY TABS ─────────────────────────────────────────────────────────

function DayTabs({
  activeDay,
  setActiveDay,
}: {
  activeDay: string;
  setActiveDay: (id: string) => void;
}): JSX.Element {
  return (
    <div
      style={{ display: "flex", gap: 10, marginBottom: 36, flexWrap: "wrap" }}
    >
      {DAYS.map((d: DayTab) => (
        <button
          key={d.id}
          onClick={() => setActiveDay(d.id)}
          style={{
            padding: "10px 24px",
            borderRadius: 30,
            border: "1px solid",
            borderColor: activeDay === d.id ? "var(--g)" : "var(--border)",
            background: activeDay === d.id ? "var(--g)" : "transparent",
            color: activeDay === d.id ? "#fff" : "var(--text2)",
            fontFamily: "var(--font-display)",
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: ".5px",
            cursor: "pointer",
            transition: "all .2s",
          }}
        >
          {d.label} · {d.date}
        </button>
      ))}
    </div>
  );
}
