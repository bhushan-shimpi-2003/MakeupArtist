"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { navLinks, siteConfig } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E8E2D6] py-3.5 shadow-sm"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex items-center justify-between">
          
          {/* Logo / Brand — exact match from mockup */}
          <Link href="/" className="flex flex-col items-center leading-none no-underline group" onClick={closeMenu}>
            <div className="flex items-center gap-2">
              <span className="w-5 h-px bg-[#1A1008]/40" />
              <span
                className="text-[#1A1008] uppercase tracking-[0.25em]"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "1.2rem",
                  fontWeight: 500,
                  letterSpacing: "0.22em",
                }}
              >
                AYESHA JUTHANI
              </span>
              <span className="w-5 h-px bg-[#1A1008]/40" />
            </div>
            <span
              className="text-[#1A1008]/70 uppercase mt-1 tracking-[0.35em]"
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "0.55rem",
                fontWeight: 400,
              }}
            >
              MAKEUP ARTIST
            </span>
          </Link>

          {/* Center Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[#1A1008]/85 hover:text-[#9E7B3B] transition-colors duration-200 no-underline"
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "0.62rem",
                  fontWeight: 500,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Button / Mobile Menu Toggle */}
          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center justify-center transition-all duration-300 no-underline text-[#FAF7F2] hover:bg-[#85652D]"
              style={{
                backgroundColor: "#9E7B3B",
                padding: "0.6rem 1.4rem",
                fontFamily: "var(--font-montserrat)",
                fontSize: "0.62rem",
                fontWeight: 500,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                borderRadius: "3px",
                boxShadow: "0 2px 10px rgba(158, 123, 59, 0.2)",
              }}
            >
              BOOK YOUR DATE
            </Link>

            {/* Mobile Hamburger button */}
            <button
              className="lg:hidden flex flex-col justify-center items-center gap-1.5 p-2 z-50 rounded"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle Navigation"
            >
              <span
                className={`block h-[1.5px] w-6 bg-[#1A1008] transition-all duration-300 ${
                  menuOpen ? "rotate-45 translate-y-[7.5px]" : ""
                }`}
              />
              <span
                className={`block h-[1.5px] w-6 bg-[#1A1008] transition-all duration-300 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-[1.5px] w-6 bg-[#1A1008] transition-all duration-300 ${
                  menuOpen ? "-rotate-45 -translate-y-[7.5px]" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-[#1A1008] flex flex-col items-center justify-center transition-all duration-500 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="text-[#FAF7F2] hover:text-[#9E7B3B] transition-colors duration-200 no-underline"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "2rem",
                fontWeight: 400,
                letterSpacing: "0.15em",
              }}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-8 flex flex-col items-center gap-4">
            <Link
              href="/contact"
              onClick={closeMenu}
              className="btn-primary"
              style={{
                backgroundColor: "#9E7B3B",
                borderColor: "#9E7B3B",
                fontSize: "0.7rem",
                padding: "0.8rem 2rem",
              }}
            >
              BOOK YOUR DATE
            </Link>
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9E7B3B] text-xs tracking-widest mt-2 uppercase"
            >
              {siteConfig.instagramHandle}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
