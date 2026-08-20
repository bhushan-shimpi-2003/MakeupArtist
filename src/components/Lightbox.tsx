import { useEffect, useCallback, useRef } from "react";
import { PortfolioItem } from "../lib/data";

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

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose, onPrev, onNext]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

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
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#1A1008]/95 backdrop-blur-md"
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
        className="absolute top-6 right-6 z-50 text-[#FAF7F2]/80 hover:text-[#FAF7F2] transition-colors flex items-center gap-2 text-xs tracking-widest uppercase bg-transparent border-0 cursor-pointer"
        aria-label="Close lightbox"
      >
        <span>Close</span>
        <svg width="16" height="16" viewBox="0 0 14 14" fill="none">
          <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
      </button>

      {/* Prev button */}
      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-4 lg:left-8 z-50 text-[#FAF7F2]/60 hover:text-[#FAF7F2] p-4 bg-transparent border-0 cursor-pointer"
        aria-label="Previous image"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M15 18L9 12L15 6"/>
        </svg>
      </button>

      {/* Next button */}
      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-4 lg:right-8 z-50 text-[#FAF7F2]/60 hover:text-[#FAF7F2] p-4 bg-transparent border-0 cursor-pointer"
        aria-label="Next image"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M9 18L15 12L9 6"/>
        </svg>
      </button>

      {/* Image container */}
      <div
        className="relative mx-12 lg:mx-28 max-w-[850px] max-h-[82vh] flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={current.image}
          alt={current.alt}
          className="max-w-full max-h-[82vh] object-contain rounded shadow-2xl"
        />
      </div>

      {/* Bottom meta */}
      <div
        className="absolute bottom-6 left-0 right-0 flex justify-center items-center gap-6"
      >
        <span
          className="text-[#9E7B3B] text-xs font-semibold tracking-widest uppercase"
        >
          {current.category}
        </span>
        <span
          className="text-[#FAF7F2]/40 text-xs tracking-wider"
        >
          {currentIndex + 1} / {items.length}
        </span>
      </div>
    </div>
  );
}
