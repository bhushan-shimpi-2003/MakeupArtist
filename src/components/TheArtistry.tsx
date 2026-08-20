const artistryItems = [
  {
    title: "BRIDAL",
    description:
      "Timeless bridal looks that highlight your natural beauty and make you feel like the most radiant version of yourself.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 22L9 11L16 17L23 11L26 22H6Z" stroke="#9E7B3B" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="16" cy="11" r="1.5" stroke="#9E7B3B" strokeWidth="1.1"/>
        <circle cx="9" cy="8" r="1.2" stroke="#9E7B3B" strokeWidth="1.1"/>
        <circle cx="23" cy="8" r="1.2" stroke="#9E7B3B" strokeWidth="1.1"/>
        <path d="M4 24H28" stroke="#9E7B3B" strokeWidth="1.1" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "ENGAGEMENT",
    description:
      "Soft, romantic and camera-ready looks for your special day that stay flawless from the first ceremony to the grand celebration.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="16" r="7" stroke="#9E7B3B" strokeWidth="1.1"/>
        <circle cx="20" cy="16" r="7" stroke="#9E7B3B" strokeWidth="1.1"/>
        <path d="M16 11L17.5 7H14.5L16 11Z" stroke="#9E7B3B" strokeWidth="1.1" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "PARTY",
    description:
      "Glamorous makeup for receptions, sangeet, and festive evenings that makes you stand out with effortless sophistication.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 4V28M4 16H28M7.5 7.5L24.5 24.5M24.5 7.5L7.5 24.5" stroke="#9E7B3B" strokeWidth="1.1" strokeLinecap="round"/>
        <circle cx="16" cy="16" r="3" fill="#9E7B3B" fillOpacity="0.2" stroke="#9E7B3B" strokeWidth="1.1"/>
      </svg>
    ),
  },
  {
    title: "PRE-WEDDING",
    description:
      "Cinematic editorial looks for pre-wedding shoots that are long-lasting, photogenic, and tailored to your location's vibe.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="5" y="9" width="22" height="16" rx="1" stroke="#9E7B3B" strokeWidth="1.1"/>
        <circle cx="16" cy="17" r="5" stroke="#9E7B3B" strokeWidth="1.1"/>
        <path d="M12 9L14 6H18L20 9" stroke="#9E7B3B" strokeWidth="1.1" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export default function TheArtistry() {
  return (
    <section className="py-20 lg:py-28 bg-[#FAF7F2]">
      <div className="max-w-[1520px] mx-auto px-6 sm:px-10 lg:px-16">
        
        {/* Section Heading — 25% Larger, pure editorial typography */}
        <div className="text-center mb-16">
          <span className="text-[#9E7B3B] uppercase tracking-[0.28em] text-[11px] font-medium block mb-3">
            SERVICES & EXPERTISE
          </span>
          <h2
            className="text-[#1A1008] uppercase tracking-[0.2em] font-cormorant font-light"
            style={{
              fontSize: "clamp(2.5rem, 4.2vw, 4.2rem)",
            }}
          >
            THE ARTISTRY
          </h2>
          <div className="w-10 h-px bg-[#9E7B3B] mx-auto mt-4" />
        </div>

        {/* 4 Columns Side-by-Side with clean airy whitespace & soft dividers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-[#EAE4D9]">
          {artistryItems.map((item, idx) => (
            <div
              key={idx}
              className="px-6 lg:px-8 py-4 flex flex-col items-center text-center group transition-all duration-300"
            >
              {/* Gold Line Art Icon */}
              <div className="mb-5 flex items-center justify-center h-11 w-11 text-[#9E7B3B] transition-transform duration-500 group-hover:scale-110">
                {item.icon}
              </div>

              {/* Title */}
              <h3
                className="text-[#1A1008] uppercase mb-3 text-sm font-semibold tracking-[0.2em]"
              >
                {item.title}
              </h3>

              {/* Description */}
              <p
                className="text-[#1A1008]/75 max-w-xs text-xs sm:text-[13px] leading-relaxed"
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
