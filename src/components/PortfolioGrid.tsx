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

  // Height classes for masonry variation
  const getHeight = (idx: number): string => {
    const patterns = ["380px", "480px", "420px", "350px", "520px", "400px"];
    return patterns[idx % patterns.length];
  };

  return (
    <>
      {/* Category Filter */}
      <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 mb-14">
        {portfolioCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className="transition-all duration-300"
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "0.58rem",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              fontWeight: 500,
              padding: "0.6rem 1.4rem",
              border: `1px solid ${activeCategory === cat ? "#C9A96E" : "#E5DDD1"}`,
              background: activeCategory === cat ? "#C9A96E" : "transparent",
              color: activeCategory === cat ? "#FAF7F2" : "#1A1008",
              cursor: "pointer",
            }}
          >
            {cat === "all" ? "All" : cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* Masonry Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {filtered.map((item, idx) => (
          <div
            key={item.id}
            className="relative overflow-hidden group cursor-pointer break-inside-avoid mb-4"
            style={{ height: getHeight(idx) }}
            onClick={() => openLightbox(idx)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && openLightbox(idx)}
            aria-label={`View ${item.category} photo`}
          >
            <Image
              src={item.image}
              alt={item.alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              loading="lazy"
            />
            {/* Hover overlay */}
            <div
              className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ background: "linear-gradient(to top, rgba(26,16,8,0.7) 0%, transparent 60%)" }}
            >
              <span
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "0.55rem",
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  color: "#C9A96E",
                }}
              >
                {item.category}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="text-center py-20">
          <p
            className="text-[#3D2B1A]"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "1.5rem",
              fontWeight: 300,
            }}
          >
            No images in this category yet.
          </p>
        </div>
      )}

      {/* Lightbox */}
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
