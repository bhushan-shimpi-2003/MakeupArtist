"use client";

const artistryItems = [
  {
    title: "BRIDAL",
    description:
      "Timeless bridal looks that highlight your natural beauty and make you feel like the best version of yourself.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Bridal Tiara / Crown line art */}
        <path d="M6 22L9 11L16 17L23 11L26 22H6Z" stroke="#9E7B3B" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="16" cy="11" r="1.5" stroke="#9E7B3B" strokeWidth="1.2"/>
        <circle cx="9" cy="8" r="1.2" stroke="#9E7B3B" strokeWidth="1.2"/>
        <circle cx="23" cy="8" r="1.2" stroke="#9E7B3B" strokeWidth="1.2"/>
        <path d="M4 24H28" stroke="#9E7B3B" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "ENGAGEMENT",
    description:
      "Soft, elegant and camera-ready looks for your special day that stays flawless from ceremony to celebration.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Twin Rings / Flower motif */}
        <circle cx="12" cy="16" r="7" stroke="#9E7B3B" strokeWidth="1.2"/>
        <circle cx="20" cy="16" r="7" stroke="#9E7B3B" strokeWidth="1.2"/>
        <path d="M16 11L17.5 7H14.5L16 11Z" stroke="#9E7B3B" strokeWidth="1.2" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "PARTY",
    description:
      "Glamorous makeup for receptions, sangeet, parties and special occasions that makes you stand out effortlessly.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Starburst / Sparkle motif */}
        <path d="M16 4V28M4 16H28M7.5 7.5L24.5 24.5M24.5 7.5L7.5 24.5" stroke="#9E7B3B" strokeWidth="1.2" strokeLinecap="round"/>
        <circle cx="16" cy="16" r="3" fill="#9E7B3B" fillOpacity="0.2" stroke="#9E7B3B" strokeWidth="1.2"/>
      </svg>
    ),
  },
  {
    title: "PRE-WEDDING",
    description:
      "Flawless looks for pre-wedding shoots that are long-lasting, photogenic and perfectly suited to your vibe.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Camera / Lens / Lotus editorial icon */}
        <rect x="5" y="9" width="22" height="16" rx="2" stroke="#9E7B3B" strokeWidth="1.2"/>
        <circle cx="16" cy="17" r="5" stroke="#9E7B3B" strokeWidth="1.2"/>
        <path d="M12 9L14 6H18L20 9" stroke="#9E7B3B" strokeWidth="1.2" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export default function TheArtistry() {
  return (
    <section className="py-20 lg:py-24 bg-[#FAF7F2] border-t border-b border-[#E8E2D6]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* Section Heading — Exact match from mockup */}
        <div className="text-center mb-16">
          <h2
            className="text-[#1A1008] uppercase tracking-[0.25em]"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(2rem, 3.5vw, 3rem)",
              fontWeight: 400,
              letterSpacing: "0.22em",
            }}
          >
            THE ARTISTRY
          </h2>
          <div className="w-12 h-px bg-[#9E7B3B] mx-auto mt-4" />
        </div>

        {/* 4 Columns Side-by-Side with divider lines */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E8E2D6]">
          {artistryItems.map((item, idx) => (
            <div
              key={idx}
              className="px-6 lg:px-8 py-8 sm:py-4 flex flex-col items-center text-center group transition-colors duration-300"
            >
              {/* Gold Line Art Icon */}
              <div className="mb-5 flex items-center justify-center h-10 w-10 text-[#9E7B3B] transition-transform duration-300 group-hover:scale-110">
                {item.icon}
              </div>

              {/* Title */}
              <h3
                className="text-[#1A1008] uppercase mb-4"
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                }}
              >
                {item.title}
              </h3>

              {/* Description */}
              <p
                className="text-[#1A1008]/80 max-w-xs"
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "0.78rem",
                  lineHeight: 1.75,
                }}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
