import { Suspense } from "react";
import HeroSection from "../components/Hero";
import StatsGrid from "../components/StatsSection";
import AgendaTabs from "../components/AgendaTabs";

// Next.js 16: Type-safe async params
type Props = {
  searchParams: Promise<{ tab?: string }>;
};

export default async function Page({ searchParams }: Props) {
  const { tab = "sme" } = await searchParams;

  return (
    <main className="pt-20">
      <HeroSection />
      
      <section className="relative z-20 -mt-16 container mx-auto px-6">
        <StatsGrid />
      </section>

      {/* Featured Companies with Next.js 16 "use cache" logic inside */}
      <section id="companies" className="py-24 overflow-hidden border-b border-gray-50">
        <h3 className="text-center text-gray-400 font-bold uppercase tracking-[0.2em] mb-12 text-xs">
          Featured Growth Engines
        </h3>
        <InfiniteLogoScroller />
      </section>

      <section id="agenda" className="py-24 bg-[#fcfdfe]">
        <div className="container mx-auto px-6">
          <div className="mb-12 text-center md:text-left">
            <h2 className="text-4xl font-black text-[#003366]">Bharat Connect Agenda</h2>
            <p className="text-gray-500 mt-2">6th March — 11th March 2026</p>
          </div>
          
          <Suspense fallback={<div className="h-96 bg-gray-100 animate-pulse rounded-3xl" />}>
            <AgendaTabs activeTab={tab} />
          </Suspense>
        </div>
      </section>
    </main>
  );
}

// Next.js 16: Demonstrating "use cache" for static/high-performance data
async function InfiniteLogoScroller() {
 // "use cache"; // New V16 directive
  
  const logos = ["logo1.png", "logo2.png", "logo3.png", "logo4.png", "logo5.png"];

  return (
    <div className="flex gap-16 animate-infinite-scroll w-[200%]">
      {[...logos, ...logos].map((logo, i) => (
        <div key={i} className="w-40 h-16 shrink-0 grayscale opacity-40 hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="bg-gray-200 w-full h-8 rounded animate-pulse" /> {/* Placeholder for PNG */}
        </div>
      ))}
    </div>
  );
}