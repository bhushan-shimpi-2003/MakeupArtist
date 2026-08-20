"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Lightbox from "./Lightbox";
import { portfolioItems, portfolioCategories, PortfolioCategory } from "@/lib/data";

export default function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      activeCategory === "all"
        ? portfolioItems
        : portfolioItems.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  const openLightbox = (idx: number) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);

  const goPrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
  };

  const goNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filtered.length);
  };

  return (
    <>
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-14">
        {portfolioCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className="transition-all duration-200"
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "0.62rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              fontWeight: 500,
              padding: "0.6rem 1.4rem",
              border: `1px solid ${activeCategory === cat ? "#9E7B3B" : "#E8E2D6"}`,
              backgroundColor: activeCategory === cat ? "#9E7B3B" : "transparent",
              color: activeCategory === cat ? "#FAF7F2" : "#1A1008",
              borderRadius: "2px",
              cursor: "pointer",
            }}
          >
            {cat === "all" ? "ALL" : cat.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Masonry / Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item, idx) => (
          <div
            key={item.id}
            className="group relative h-[380px] sm:h-[420px] rounded overflow-hidden shadow-md cursor-pointer"
            onClick={() => openLightbox(idx)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && openLightbox(idx)}
            aria-label={`View ${item.category} look`}
          >
            <Image
              src={item.image}
              alt={item.alt}
              fill
              className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            
            {/* Hover overlay with label */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6"
            >
              <span
                className="text-[#9E7B3B] text-[11px] font-semibold tracking-widest uppercase mb-1"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {item.category}
              </span>
              <p
                className="text-[#FAF7F2] text-sm"
                style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.2rem" }}
              >
                {item.alt}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Component */}
      {lightboxIndex !== null && (
        <Lightbox
          items={filtered}
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onPrev={goPrev}
          onNext={goNext}
        />
      )}
    </>
  );
}
