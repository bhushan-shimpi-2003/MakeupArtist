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
    <section className="py-12 lg:py-16 bg-[#FAF7F2]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* 3-Column Unified Section: [About Copy] | [Ayesha Portrait] | [The Transformation Slider] */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">

          {/* Column 1: About Ayesha Copy (~35% width, lg:col-span-4) */}
          <div className="lg:col-span-4 flex flex-col justify-center pr-0 lg:pr-2">
            <span
              className="text-[#9E7B3B] uppercase mb-3 font-semibold text-[10px] tracking-[0.22em]"
            >
              ABOUT AYESHA
            </span>

            <h2
              className="text-[#1A1008] mb-5 font-cormorant font-normal leading-[1.12]"
              style={{
                fontSize: "clamp(2.2rem, 3.6vw, 3.2rem)",
              }}
            >
              More Than Makeup,
              <br />
              It&apos;s <span style={{ color: "#9E7B3B" }}>My Passion.</span>
            </h2>

            <p
              className="text-[#1A1008]/85 mb-3 text-xs sm:text-[13px] leading-relaxed"
            >
              Makeup is not just about changing how you look, it&apos;s about bringing out the most confident, beautiful version of you.
            </p>

            <p
              className="text-[#1A1008]/85 mb-6 text-xs sm:text-[13px] leading-relaxed"
            >
              With a keen eye for detail and a love for perfection, I create timeless, elegant looks that reflect your personality and style.
            </p>

            <div>
              <Link
                to="/about"
                className="inline-flex items-center justify-center transition-all duration-300 no-underline text-[#FAF7F2] hover:bg-[#85652D] text-[10px] font-medium tracking-[0.18em] uppercase py-3 px-8 rounded-[2px] shadow-sm"
                style={{ backgroundColor: "#9E7B3B" }}
              >
                KNOW MY JOURNEY
              </Link>
            </div>
          </div>

          {/* Column 2: Ayesha Portrait (~28% width, lg:col-span-3) */}
          <div className="lg:col-span-3 flex items-center justify-center">
            <div className="img-luxury-card relative w-full h-[340px] sm:h-[380px] lg:h-[410px] rounded overflow-hidden shadow-md">
              <img
                src="/images/ayesha-portrait.jpg"
                alt="Ayesha Juthani Portrait"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Column 3: The Transformation Before/After (~37% width, lg:col-span-5) */}
          <div className="lg:col-span-5 flex flex-col justify-center pl-0 lg:pl-4">
            
            {/* Header above slider */}
            <div className="mb-3 text-center sm:text-left">
              <span
                className="text-[#1A1008] uppercase tracking-[0.2em] font-medium text-xs"
              >
                THE TRANSFORMATION
              </span>
            </div>

            {/* Interactive Before/After Slider */}
            <div
              ref={containerRef}
              className="relative select-none cursor-ew-resize overflow-hidden rounded shadow-lg w-full h-[260px] sm:h-[300px] lg:h-[340px] transition-shadow duration-500 hover:shadow-2xl"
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
                  className="absolute top-4 right-4 z-10 bg-white/85 backdrop-blur-sm px-2.5 py-1 text-[#1A1008] text-[10px] font-semibold tracking-widest uppercase border border-white/60 shadow-sm"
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
                    className="w-full h-full object-cover object-center filter grayscale-[30%] brightness-[92%] pointer-events-none"
                    draggable={false}
                  />
                </div>
                {/* BEFORE label badge */}
                <div
                  className="absolute top-4 left-4 z-10 bg-white/85 backdrop-blur-sm px-2.5 py-1 text-[#1A1008] text-[10px] font-semibold tracking-widest uppercase border border-white/60 shadow-sm"
                >
                  BEFORE
                </div>
              </div>

              {/* Central Divider Handle with (< >) circle */}
              <div
                className="absolute top-0 bottom-0 z-20 flex items-center justify-center pointer-events-none"
                style={{
                  left: `${sliderPos}%`,
                  transform: "translateX(-50%)",
                }}
              >
                {/* Line */}
                <div className="absolute top-0 bottom-0 w-[1.5px] bg-white shadow" />
                {/* Handle Circle */}
                <div
                  className="relative w-8 h-8 rounded-full bg-white border border-[#9E7B3B] shadow-md flex items-center justify-center text-[#9E7B3B] text-xs font-bold pointer-events-auto cursor-ew-resize transition-transform duration-200 hover:scale-115"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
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
