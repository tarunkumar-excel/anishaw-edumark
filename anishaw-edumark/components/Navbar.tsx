"use client";
import { useState, useEffect } from "react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Why Us", href: "#why" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy/95 backdrop-blur-xl border-b border-cyan/10 shadow-lg shadow-navy/50"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand to-cyan flex items-center justify-center text-navy font-bebas text-lg">
            A
          </div>
          <span
            className="font-bebas text-xl tracking-widest"
            style={{ fontFamily: "'Bebas Neue', cursive" }}
          >
            <span className="text-cyan">Anishaw</span>{" "}
            <span className="text-gold">Edu Mark</span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) =>
            link.label === "Contact" ? (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="px-5 py-2 rounded-lg bg-brand hover:bg-cyan hover:text-navy font-semibold text-sm tracking-wide transition-all duration-200"
                >
                  Enroll Now
                </a>
              </li>
            ) : (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-muted hover:text-cyan text-sm font-medium tracking-wide transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            )
          )}
        </ul>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-muted hover:text-cyan transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            {menuOpen ? (
              <path d="M18 6 6 18M6 6l12 12" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-deep/98 backdrop-blur-xl border-t border-cyan/10">
          <ul className="flex flex-col px-5 py-4 gap-3">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`block py-2 text-sm font-medium transition-colors ${
                    link.label === "Contact"
                      ? "text-cyan font-bold"
                      : "text-muted hover:text-white"
                  }`}
                >
                  {link.label === "Contact" ? "→ Enroll Now" : link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
