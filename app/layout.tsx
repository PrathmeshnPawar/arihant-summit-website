import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Arihant Investor Summit 2026 | Bharat Connect",
  description: "Exclusive access to SME, Unlisted and Mainboard opportunities.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-white antialiased text-[#003366]`}>
        <header className="fixed top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-gray-100 py-4">
          <div className="container mx-auto px-6 flex justify-between items-center">
            <div className="font-black text-2xl tracking-tighter italic">
              ARIHANT <span className="text-orange-500 underline">CAPITAL</span>
            </div>
            <nav className="hidden md:flex gap-8 font-bold text-xs uppercase tracking-widest">
              <a href="#agenda" className="hover:text-orange-500 transition-colors">Agenda</a>
              <a href="#companies" className="hover:text-orange-500 transition-colors">Sectors</a>
              <a 
                href="https://forms.gle/tgNcN97Ha6GcFxVy8" 
                className="bg-[#003366] text-white px-6 py-2 rounded-full hover:bg-orange-500 transition-all"
              >
                Register
              </a>
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}