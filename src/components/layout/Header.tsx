"use client";

import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/providers/ThemeProvider";
import { MobileMenu } from "./MobileMenu";
import { Button } from "@/components/ui/Button";
import { NAV_LINKS } from "@/lib/constants";

export function Header() {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-[100] py-4 transition-all duration-300"
        style={{
          background: scrolled
            ? theme === "dark"
              ? "rgba(17,16,16,.88)"
              : "rgba(245,244,240,.88)"
            : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid var(--div)" : "1px solid transparent",
        }}
      >
        <div className="max-w-[1200px] mx-auto px-6 md:px-8 lg:px-10">
          <nav className="flex items-center justify-between gap-8" aria-label="Main navigation">

            {/* Logo */}
            <a href="#" className="flex items-center gap-3 flex-shrink-0" aria-label="Forō Studio — home">
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
                <rect x="1" y="1" width="12" height="12" rx="2" fill="currentColor" />
                <rect x="15" y="1" width="14" height="14" rx="3" fill="#c8a96e" />
                <rect x="1" y="15" width="14" height="14" rx="3" fill="#c8a96e" opacity=".35" />
                <rect x="17" y="17" width="12" height="12" rx="2" fill="currentColor" opacity=".4" />
              </svg>
              <span
                className="font-display text-xl font-medium"
                style={{ letterSpacing: "-.035em", color: "var(--fg)" }}
              >
                For<span style={{ color: "var(--accent)" }}>ō</span> Studio
              </span>
            </a>

            {/* Desktop nav */}
            <ul className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="nav-link text-sm font-medium">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={toggle}
                className="flex items-center justify-center w-9 h-9 rounded-md border transition-all duration-150"
                style={{ color: "var(--muted)", borderColor: "var(--brd)" }}
                aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              >
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </button>

              <Button as="a" href="#contact" className="hidden md:inline-flex">
                Book a call
              </Button>

              {/* Hamburger */}
              <button
                onClick={() => setMenuOpen((v) => !v)}
                className="flex md:hidden flex-col justify-center gap-[5px] w-9 h-9 p-2 rounded-md border"
                style={{ borderColor: "var(--brd)" }}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
              >
                <span
                  className="block h-[1.5px] transition-all duration-300"
                  style={{
                    background: "var(--fg)",
                    transform: menuOpen ? "translateY(6.5px) rotate(45deg)" : "none",
                    transformOrigin: "center",
                  }}
                />
                <span
                  className="block h-[1.5px] transition-all duration-300"
                  style={{ background: "var(--fg)", opacity: menuOpen ? 0 : 1 }}
                />
                <span
                  className="block h-[1.5px] transition-all duration-300"
                  style={{
                    background: "var(--fg)",
                    transform: menuOpen ? "translateY(-6.5px) rotate(-45deg)" : "none",
                    transformOrigin: "center",
                  }}
                />
              </button>
            </div>

          </nav>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
