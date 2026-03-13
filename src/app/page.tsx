// Next.js 16 App Router page — Server Component by default.
// `params` and `searchParams` are now async in Next.js 16.
// This page has neither, so a standard sync Server Component is correct.
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import Overview from "@/components/Overview";
import CompaniesScroller from "@/components/CompaniesScroller";
import Agenda from "@/components/Agenda";
import WhyAttend from "@/components/WhyAttend";
import About from "@/components/About";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import { JSX } from "react";

export default function Page(): JSX.Element {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <StatsBar />
        <Overview />
        <CompaniesScroller />
        <Agenda />
        <WhyAttend />
        <About />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
