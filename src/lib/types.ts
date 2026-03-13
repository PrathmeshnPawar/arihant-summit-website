// ─── SHARED TYPES ────────────────────────────────────────────────────────────

export interface Stat {
  n: string;
  label: string;
}

export interface HeroCardItem {
  label: string;
  hi: string;
  rest: string;
  sub: string;
}

export interface NavLink {
  href: string;
  label: string;
}

export interface AgendaItem {
  num: string;
  name: string;
  time: string;
  sector: string;
  icon: string;
}

export interface SectorCompany {
  name: string;
  time: string;
  url: string;
}

export interface Sector {
  icon: string;
  name: string;
  count: number;
  bg: string;
  accent: string;
  companies: SectorCompany[];
}

export interface DayTab {
  id: string;
  label: string;
  date: string;
}

export interface AboutStat {
  n: string;
  l: string;
}

export interface FooterContact {
  name: string;
  phone: string;
  email: string;
}

export interface FooterLink {
  href: string;
  l: string;
  ext?: boolean;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export type RevealDirection = "up" | "left" | "right";
