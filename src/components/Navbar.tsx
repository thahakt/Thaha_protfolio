"use client";

import { useEffect, useState } from "react";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass-strong shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <OrchidIcon className="w-8 h-8 transition-transform duration-300 group-hover:scale-110" />
          <span
            className="font-display text-lg font-bold tracking-wide text-gray-900"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            The{" "}
            <span className="text-gradient">Orchid</span>{" "}
            Protocol
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover-underline text-sm font-medium text-gray-600 hover:text-emerald-600 transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn-orchid px-5 py-2 rounded-full text-sm font-semibold"
          >
            Hire Me
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-5 h-0.5 bg-gray-700 transition-all duration-300 ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-gray-700 transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-gray-700 transition-all duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden glass-strong mx-4 mt-2 rounded-2xl p-5 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-gray-700 font-medium hover:text-emerald-600 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="btn-orchid px-5 py-2.5 rounded-full text-sm font-semibold text-center"
          >
            Hire Me
          </a>
        </div>
      )}
    </header>
  );
}

function OrchidIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="navOrchidGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
      </defs>
      {/* Petals */}
      <ellipse cx="20" cy="12" rx="5" ry="9" fill="url(#navOrchidGrad)" opacity="0.85" transform="rotate(0 20 20)" />
      <ellipse cx="20" cy="12" rx="5" ry="9" fill="url(#navOrchidGrad)" opacity="0.7" transform="rotate(72 20 20)" />
      <ellipse cx="20" cy="12" rx="5" ry="9" fill="url(#navOrchidGrad)" opacity="0.7" transform="rotate(144 20 20)" />
      <ellipse cx="20" cy="12" rx="5" ry="9" fill="url(#navOrchidGrad)" opacity="0.7" transform="rotate(216 20 20)" />
      <ellipse cx="20" cy="12" rx="5" ry="9" fill="url(#navOrchidGrad)" opacity="0.7" transform="rotate(288 20 20)" />
      {/* Center */}
      <circle cx="20" cy="20" r="4" fill="white" />
      <circle cx="20" cy="20" r="2.5" fill="url(#navOrchidGrad)" />
    </svg>
  );
}
