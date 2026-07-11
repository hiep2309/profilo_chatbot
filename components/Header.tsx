"use client";

import { useEffect, useRef, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { navLinks } from "@/lib/data";
import { useTheme } from "@/hooks/useTheme";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const { theme, toggleTheme, ready } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nav-open", menuOpen);
    return () => document.body.classList.remove("nav-open");
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const isDark = theme === "dark";

  return (
    <header ref={headerRef} className={`header${scrolled ? " scrolled" : ""}`} id="header">
      <nav className="nav container">
        <a href="#hero" className="nav__logo" onClick={closeMenu}>
          Portfolio
        </a>
        <ul className={`nav__menu${menuOpen ? " open" : ""}`} id="navMenu">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`nav__link${link.href === "#contact" ? " nav__link--cta" : ""}`}
                onClick={closeMenu}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav__actions">
          <button
            type="button"
            className="theme-toggle nav__theme-toggle"
            onClick={toggleTheme}
            aria-label={isDark ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"}
            aria-pressed={isDark}
            title={isDark ? "Light mode" : "Dark mode"}
          >
            <span className="theme-toggle__icon" suppressHydrationWarning>
              {ready ? (
                isDark ? (
                  <Sun className="h-[1.1rem] w-[1.1rem]" strokeWidth={2} aria-hidden />
                ) : (
                  <Moon className="h-[1.1rem] w-[1.1rem]" strokeWidth={2} aria-hidden />
                )
              ) : (
                <Moon className="h-[1.1rem] w-[1.1rem] opacity-0" aria-hidden />
              )}
            </span>
          </button>
          <button
            className={`nav__toggle${menuOpen ? " active" : ""}`}
            id="navToggle"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
    </header>
  );
}
