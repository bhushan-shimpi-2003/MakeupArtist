"use client";

import { useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { PortfolioItem } from "@/lib/data";

interface LightboxProps {
  items: PortfolioItem[];
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function Lightbox({
  items,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  const current = items[currentIndex];
  const touchStartX = useRef<number | null>(null);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose, onPrev, onNext]);

  // Prevent body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // Touch/swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) onNext();
      else onPrev();
    }
    touchStartX.current = null;
  };

  const handleOverlayClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) onClose();
    },
    [onClose]
  );

  if (!current) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{ background: "rgba(26, 16, 8, 0.96)" }}
      onClick={handleOverlayClick}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio image viewer"
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-50 text-[#FAF7F2]/70 hover:text-[#FAF7F2] transition-colors duration-300 flex items-center gap-2"
        style={{
          fontFamily: "var(--font-montserrat)",
          fontSize: "0.6rem",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          background: "none",
          border: "none",
          cursor: "pointer",
        }}
        aria-label="Close lightbox"
      >
        <span>Close</span>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.2"/>
        </svg>
      </button>

      {/* Prev button */}
      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-4 lg:left-8 z-50 text-[#FAF7F2]/60 hover:text-[#FAF7F2] transition-colors duration-300 p-4"
        style={{ background: "none", border: "none", cursor: "pointer" }}
        aria-label="Previous image"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M15 18L9 12L15 6"/>
        </svg>
      </button>

      {/* Next button */}
      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-4 lg:right-8 z-50 text-[#FAF7F2]/60 hover:text-[#FAF7F2] transition-colors duration-300 p-4"
        style={{ background: "none", border: "none", cursor: "pointer" }}
        aria-label="Next image"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M9 18L15 12L9 6"/>
        </svg>
      </button>

      {/* Image container */}
      <div
        className="relative mx-16 lg:mx-32"
        style={{
          maxWidth: "900px",
          maxHeight: "85vh",
          width: "100%",
          aspectRatio: current.aspectRatio === "portrait" ? "3/4"
            : current.aspectRatio === "landscape" ? "4/3"
            : current.aspectRatio === "tall" ? "2/3"
            : "1/1",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={current.image}
          alt={current.alt}
          fill
          className="object-contain"
          sizes="(max-width: 1024px) 90vw, 900px"
          priority
        />
      </div>

      {/* Bottom meta */}
      <div
        className="absolute bottom-6 left-0 right-0 flex justify-center items-center gap-6"
      >
        <span
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "0.58rem",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "#C9A96E",
          }}
        >
          {current.category}
        </span>
        <span
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "0.58rem",
            letterSpacing: "0.15em",
            color: "#FAF7F2",
            opacity: 0.4,
          }}
        >
          {currentIndex + 1} / {items.length}
        </span>
      </div>
    </div>
  );
}
