import { Link } from "react-router-dom";
import { navLinks, siteConfig } from "../lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1A1008] py-16 px-6 sm:px-10 lg:px-14 border-t border-[#3D2B1A]">
      <div className="max-w-[1440px] mx-auto">

        {/* Top Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pb-12 border-b border-[#3D2B1A]">

          {/* Brand */}
          <div className="flex flex-col gap-3">
            <Link to="/" className="no-underline">
              <span
                className="block text-[#FAF7F2] font-cormorant text-2xl font-normal tracking-wider"
              >
                Ayesha Juthani
              </span>
              <span
                className="block text-[#9E7B3B] mt-1 text-[9px] tracking-[0.3em] uppercase"
              >
                Makeup Artist
              </span>
            </Link>
            <p
              className="text-[#FAF7F2]/50 mt-4 text-xs leading-relaxed"
            >
              Crafting looks as unique as you.
              <br />
              Luxury bridal makeup artistry.
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex flex-col gap-3">
            <span
              className="text-[#9E7B3B] mb-2 text-[10px] tracking-[0.25em] uppercase font-semibold"
            >
              PAGES
            </span>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-[#FAF7F2]/60 hover:text-[#FAF7F2] transition-colors duration-200 no-underline text-xs tracking-wider"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Social & Contact */}
          <div className="flex flex-col gap-3">
            <span
              className="text-[#9E7B3B] mb-2 text-[10px] tracking-[0.25em] uppercase font-semibold"
            >
              CONNECT
            </span>
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FAF7F2]/60 hover:text-[#FAF7F2] transition-colors duration-200 no-underline flex items-center gap-2 text-xs"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
              </svg>
              Instagram
            </a>
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FAF7F2]/60 hover:text-[#FAF7F2] transition-colors duration-200 no-underline flex items-center gap-2 text-xs"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
              </svg>
              WhatsApp
            </a>
            <span className="text-[#FAF7F2]/60 text-xs">
              {siteConfig.location}
            </span>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p
            className="text-[#FAF7F2]/30 text-[11px] tracking-wider"
          >
            &copy; {year} Ayesha Juthani. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              to="/contact"
              className="text-[#FAF7F2]/30 hover:text-[#9E7B3B] transition-colors duration-200 no-underline text-[10px] tracking-widest uppercase"
            >
              BOOK A SESSION
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
