"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

export default function BeforeAfterSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updatePosition = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setPosition(pct);
  }, []);

  // Mouse events
  const onMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setDragging(true);
    updatePosition(e.clientX);
  };

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!dragging) return;
      updatePosition(e.clientX);
    };
    const onMouseUp = () => setDragging(false);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [dragging, updatePosition]);

  // Touch events
  const onTouchStart = (e: React.TouchEvent) => {
    updatePosition(e.touches[0].clientX);
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      updatePosition(e.touches[0].clientX);
    };

    container.addEventListener("touchmove", onTouchMove, { passive: false });
    return () => container.removeEventListener("touchmove", onTouchMove);
  }, [updatePosition]);

  return (
    <section className="py-24 lg:py-32 bg-[#F0EBE1]">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16">

        {/* Header */}
        <div className="text-center mb-16">
          <ScrollReveal>
            <span className="section-label inline-block mb-4">Before & After</span>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h2
              className="text-[#1A1008]"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(2.2rem, 4.5vw, 4rem)",
                fontWeight: 300,
              }}
            >
              The Transformation
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div className="w-12 h-px bg-[#C9A96E] mx-auto mt-6" />
          </ScrollReveal>
          <ScrollReveal delay={250}>
            <p
              className="text-[#3D2B1A] mt-6 max-w-md mx-auto"
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "0.78rem",
                lineHeight: 1.9,
              }}
            >
              Drag the slider to reveal the transformation.
            </p>
          </ScrollReveal>
        </div>

        {/* Slider */}
        <ScrollReveal delay={150}>
          <div
            ref={containerRef}
            className="relative select-none cursor-ew-resize overflow-hidden mx-auto"
            style={{
              maxWidth: "900px",
              aspectRatio: "4/3",
              userSelect: "none",
              touchAction: "none",
            }}
            onMouseDown={onMouseDown}
            onTouchStart={onTouchStart}
          >
            {/* AFTER image (base layer — full width) */}
            <div className="absolute inset-0">
              <Image
                src="https://images.unsplash.com/photo-1614086138734-f76a50acf7a0?w=900&h=675&fit=crop&q=80"
                alt="After makeup transformation [PLACEHOLDER: replace with Ayesha's transformation photo]"
                fill
                className="object-cover"
                sizes="(max-width: 900px) 100vw, 900px"
                draggable={false}
              />
              {/* AFTER label */}
              <div
                className="absolute top-6 right-6 z-10"
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "0.6rem",
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  color: "#FAF7F2",
                  background: "rgba(26,16,8,0.6)",
                  padding: "0.4rem 0.9rem",
                }}
              >
                After
              </div>
            </div>

            {/* BEFORE image (clipped) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${position}%` }}
            >
              <div className="absolute inset-0" style={{ width: `${(100 / position) * 100}%` }}>
                <Image
                  src="https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=900&h=675&fit=crop&q=80"
                  alt="Before makeup transformation [PLACEHOLDER: replace with Ayesha's before photo]"
                  fill
                  className="object-cover"
                  sizes="(max-width: 900px) 100vw, 900px"
                  draggable={false}
                />
              </div>
              {/* BEFORE label */}
              <div
                className="absolute top-6 left-6 z-10"
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "0.6rem",
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  color: "#FAF7F2",
                  background: "rgba(26,16,8,0.6)",
                  padding: "0.4rem 0.9rem",
                }}
              >
                Before
              </div>
            </div>

            {/* Slider Handle */}
            <div
              className="absolute top-0 bottom-0 z-20 flex items-center justify-center"
              style={{
                left: `${position}%`,
                transform: "translateX(-50%)",
                pointerEvents: "none",
              }}
            >
              {/* Vertical line */}
              <div className="absolute top-0 bottom-0 w-px bg-[#FAF7F2]/90" />
              {/* Handle circle */}
              <div
                className="relative flex items-center justify-center rounded-full border-2 border-[#C9A96E] shadow-xl"
                style={{
                  width: "3rem",
                  height: "3rem",
                  background: "#FAF7F2",
                  pointerEvents: "all",
                  cursor: "ew-resize",
                }}
              >
                <svg width="18" height="10" viewBox="0 0 18 10" fill="none">
                  <path d="M1 5H17M1 5L5 1M1 5L5 9M17 5L13 1M17 5L13 9" stroke="#C9A96E" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Note */}
        <ScrollReveal delay={200}>
          <p
            className="text-center mt-6"
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "0.6rem",
              letterSpacing: "0.15em",
              color: "#C9A96E",
              textTransform: "uppercase",
            }}
          >
            Drag to reveal · Touch-friendly
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
