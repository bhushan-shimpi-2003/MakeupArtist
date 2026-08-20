import { useState, useRef, useCallback, useEffect } from "react";
import { Link } from "react-router-dom";

export default function AboutSection() {
  const [sliderPos, setSliderPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPos(pct);
  }, []);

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
    <section className="py-20 lg:py-28 bg-[#FAF7F2]">
      <div className="max-w-[1520px] mx-auto px-6 sm:px-10 lg:px-16">
        
        {/* 3-Column Unified Section: [About Copy] | [Large Editorial Portrait] | [Prominent Before/After Slider] */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* Column 1: About Ayesha Copy (~35% width, lg:col-span-4) */}
          <div className="lg:col-span-4 flex flex-col justify-center pr-0 lg:pr-4">
            <span
              className="text-[#9E7B3B] uppercase mb-4 font-medium text-[11px] tracking-[0.28em]"
            >
              ABOUT AYESHA
            </span>

            {/* Headline ~25% larger */}
            <h2
              className="text-[#1A1008] mb-6 font-cormorant font-light leading-[1.08]"
              style={{
                fontSize: "clamp(2.8rem, 4.4vw, 4.4rem)",
              }}
            >
              More Than Makeup,
              <br />
              It&apos;s <span style={{ color: "#9E7B3B", fontStyle: "italic", fontWeight: 400 }}>My Passion.</span>
            </h2>

            <p
              className="text-[#1A1008]/80 mb-4 text-sm leading-relaxed"
            >
              Makeup is not just about changing how you look, it&apos;s about illuminating the most confident, radiant version of yourself.
            </p>

            <p
              className="text-[#1A1008]/80 mb-8 text-sm leading-relaxed"
            >
              With a meticulous eye for editorial precision and skin-first artistry, I create timeless, bespoke bridal looks designed to last through every emotional moment.
            </p>

            <div>
              <Link
                to="/about"
                className="inline-flex items-center justify-center transition-all duration-300 no-underline text-[#FAF7F2] hover:bg-[#85652D] text-[11px] font-medium tracking-[0.22em] uppercase py-3.5 px-8 rounded-[1px] shadow-sm"
                style={{ backgroundColor: "#9E7B3B" }}
              >
                KNOW MY JOURNEY
              </Link>
            </div>
          </div>

          {/* Column 2: Larger Editorial Studio Portrait (~28% width, lg:col-span-3) */}
          <div className="lg:col-span-3 flex items-center justify-center">
            <div className="editorial-img-card relative w-full h-[420px] sm:h-[480px] lg:h-[560px] rounded-[2px] overflow-hidden shadow-md">
              <img
                src="/images/ayesha-portrait.jpg"
                alt="Ayesha Juthani Portrait"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Column 3: The Transformation Before/After with Highly Visible Handle (~37% width, lg:col-span-5) */}
          <div className="lg:col-span-5 flex flex-col justify-center pl-0 lg:pl-4">
            
            {/* Header above slider */}
            <div className="mb-4 flex items-center justify-between">
              <span
                className="text-[#1A1008] uppercase tracking-[0.24em] font-medium text-xs"
              >
                THE TRANSFORMATION
              </span>
              <span className="text-[#9E7B3B] text-[10px] tracking-widest uppercase font-medium">
                Drag to Compare
              </span>
            </div>

            {/* Interactive Before/After Slider — Enlarged and More Impactful */}
            <div
              ref={containerRef}
              className="relative select-none cursor-ew-resize overflow-hidden rounded-[2px] shadow-md w-full h-[320px] sm:h-[380px] lg:h-[460px] border border-[#EAE4D9]"
              onMouseDown={onMouseDown}
              onTouchStart={onTouchStart}
            >
              {/* AFTER (Full Image Background) */}
              <div className="absolute inset-0">
                <img
                  src="/images/transformation.jpg"
                  alt="Transformation After"
                  className="w-full h-full object-cover object-center pointer-events-none"
                  draggable={false}
                />
                {/* AFTER label badge */}
                <div
                  className="absolute top-4 right-4 z-10 bg-white/95 backdrop-blur-md px-3 py-1.5 text-[#1A1008] text-[10px] font-medium tracking-widest uppercase border border-[#EAE4D9] shadow-sm"
                >
                  AFTER
                </div>
              </div>

              {/* BEFORE (Clipped Image Overlay) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${sliderPos}%` }}
              >
                <div
                  className="absolute inset-0"
                  style={{ width: `${(100 / sliderPos) * 100}%` }}
                >
                  <img
                    src="/images/transformation.jpg"
                    alt="Transformation Before"
                    className="w-full h-full object-cover object-center filter grayscale-[35%] brightness-[92%] pointer-events-none"
                    draggable={false}
                  />
                </div>
                {/* BEFORE label badge */}
                <div
                  className="absolute top-4 left-4 z-10 bg-white/95 backdrop-blur-md px-3 py-1.5 text-[#1A1008] text-[10px] font-medium tracking-widest uppercase border border-[#EAE4D9] shadow-sm"
                >
                  BEFORE
                </div>
              </div>

              {/* Central Divider Handle with High-Visibility Gold/White Grip */}
              <div
                className="absolute top-0 bottom-0 z-20 flex items-center justify-center pointer-events-none"
                style={{
                  left: `${sliderPos}%`,
                  transform: "translateX(-50%)",
                }}
              >
                {/* Crisp Vertical Line */}
                <div className="absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_8px_rgba(0,0,0,0.4)]" />
                
                {/* Prominent Circular Slider Handle */}
                <div
                  className="relative w-10 h-10 rounded-full bg-white border-2 border-[#9E7B3B] shadow-[0_4px_16px_rgba(26,16,8,0.35)] flex items-center justify-center text-[#9E7B3B] pointer-events-auto cursor-ew-resize transition-transform duration-200 hover:scale-115"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9E7B3B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M8 18l-6-6 6-6M16 6l6 6-6 6" />
                  </svg>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
