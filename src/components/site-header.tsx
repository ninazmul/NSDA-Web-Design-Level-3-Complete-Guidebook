"use client";

import { useState } from "react";
import { BookOpen, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Overview", href: "/#course-structure" },
  { label: "Curriculum", href: "/#units-overview" },
  { label: "Practice bank", href: "/practice" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a className="brand" href="/" aria-label="NSDA Web Design guidebook home">
          <span className="brand-mark"><BookOpen size={19} strokeWidth={2.2} /></span>
          <span className="brand-copy"><strong>NSDA</strong><small>WEB DESIGN · LEVEL 3</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navLinks.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <div className="header-actions">
          <Button id="theme-toggle" variant="ghost" size="icon" className="theme-control" aria-label="Toggle colour theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            <Sun className="sun-icon" size={18} /><Moon className="moon-icon" size={18} />
          </Button>
          <Button variant="ghost" size="icon" className="mobile-menu-control" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
          <a href="/units/unit1-negotiation" className="header-cta">Start learning <span aria-hidden="true">→</span></a>
        </div>
      </div>
      {menuOpen && <nav className="mobile-menu" aria-label="Mobile navigation">
        {navLinks.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
        <a href="/units/unit1-negotiation" onClick={() => setMenuOpen(false)}>Start learning</a>
      </nav>}
    </header>
  );
}
