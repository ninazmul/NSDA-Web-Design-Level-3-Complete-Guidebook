import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import { GuidebookInteractions } from "@/components/guidebook-interactions";

export const metadata: Metadata = {
  title: "NSDA Web Design Level 3 | Complete Guidebook",
  description: "A practical guide to all nine NSDA Web Design Level 3 competency units, with code examples, study notes and hands-on practice.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body>
    <ThemeProvider><SiteHeader /><div id="scroll-progress" aria-hidden="true" /><GuidebookInteractions />{children}
      <footer className="site-footer"><div><strong>NSDA Web Design · Level 3</strong><span>CS-ICT-WD-L3-EN-V2 · 360 learning hours</span></div><a href="https://github.com/ninazmul" target="_blank" rel="noreferrer">Guidebook by N.I. Nazmul ↗</a></footer>
    </ThemeProvider>
  </body></html>;
}
