/**
 * AYESHA JUTHANI — Central Data Configuration
 * Exact match for luxury bridal portfolio
 */

export const siteConfig = {
  name: "Ayesha Juthani",
  title: "Ayesha Juthani | Luxury Bridal Makeup Artist",
  tagline: "Makeup Artist",
  description:
    "Crafting looks as unique as you. Luxury bridal, engagement, and editorial makeup artistry.",
  instagram: "https://www.instagram.com/makeupartist_ayesha_juthani/",
  instagramHandle: "@makeupartist_ayesha_juthani",
  whatsappNumber: "919000000000",
  whatsapp: "https://wa.me/919000000000",
  email: "mailto:hello@ayeshajuthani.com",
  emailDisplay: "hello@ayeshajuthani.com",
  location: "Pune | Mumbai | Travel Worldwide",
};

export const navLinks = [
  { label: "HOME", href: "/" },
  { label: "ABOUT", href: "/about" },
  { label: "SERVICES", href: "/services" },
  { label: "PORTFOLIO", href: "/portfolio" },
  { label: "REVIEWS", href: "/reviews" },
  { label: "CONTACT", href: "/contact" },
];

export const services = [
  {
    id: "bridal",
    number: "01",
    title: "BRIDAL",
    shortDescription:
      "Timeless bridal looks that highlight your natural beauty and make you feel like the best version of yourself.",
    description:
      "Your bridal look is the most significant beauty moment of your life. I work closely with you to understand your personality, your outfit, your vision — and create a look that feels authentically you. From the first trial to the final touch, every detail is considered.",
    image: "/images/featured-1-bridal.jpg",
    category: "bridal",
  },
  {
    id: "engagement",
    number: "02",
    title: "ENGAGEMENT",
    shortDescription:
      "Soft, elegant and camera-ready looks for your special day that stays flawless from ceremony to celebration.",
    description:
      "Your engagement is a celebration of love and new beginnings. I create soft, romantic, and glowing looks that photograph beautifully and feel effortlessly elegant for every ceremony, from roka to ring exchange.",
    image: "/images/featured-2-engagement.jpg",
    category: "engagement",
  },
  {
    id: "party",
    number: "03",
    title: "PARTY",
    shortDescription:
      "Glamorous makeup for receptions, sangeet, parties and special occasions that makes you stand out effortlessly.",
    description:
      "Every celebration deserves a perfect look. Whether it's a mehendi morning, a sangeet night, or a cocktail evening, I tailor your makeup to the mood of each unique event.",
    image: "/images/featured-3-reception.jpg",
    category: "party",
  },
  {
    id: "pre-wedding",
    number: "04",
    title: "PRE-WEDDING",
    shortDescription:
      "Flawless looks for pre-wedding shoots that are long-lasting, photogenic and perfectly suited to your vibe.",
    description:
      "Pre-wedding shoots are a chance to create stunning editorial imagery. I design looks that are cinematic and photogenic — capturing the essence of you and your story before the big day begins.",
    image: "/images/hero-bride.jpg",
    category: "pre-wedding",
  },
];

export type PortfolioCategory =
  | "all"
  | "bridal"
  | "engagement"
  | "reception"
  | "party"
  | "editorial";

export const portfolioCategories: PortfolioCategory[] = [
  "all",
  "bridal",
  "engagement",
  "reception",
  "party",
  "editorial",
];

export interface PortfolioItem {
  id: string;
  category: Exclude<PortfolioCategory, "all">;
  image: string;
  alt: string;
  aspectRatio: "portrait" | "landscape" | "square" | "tall";
  isPlaceholder: boolean;
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: "p1",
    category: "bridal",
    image: "/images/hero-bride.jpg",
    alt: "Indian Bridal Makeup — Ayesha Juthani",
    aspectRatio: "portrait",
    isPlaceholder: false,
  },
  {
    id: "p2",
    category: "bridal",
    image: "/images/featured-1-bridal.jpg",
    alt: "Classic Indian Bridal Look — Ayesha Juthani",
    aspectRatio: "portrait",
    isPlaceholder: false,
  },
  {
    id: "p3",
    category: "engagement",
    image: "/images/featured-2-engagement.jpg",
    alt: "Engagement Look — Ayesha Juthani",
    aspectRatio: "portrait",
    isPlaceholder: false,
  },
  {
    id: "p4",
    category: "reception",
    image: "/images/featured-3-reception.jpg",
    alt: "Reception Glamour — Ayesha Juthani",
    aspectRatio: "portrait",
    isPlaceholder: false,
  },
  {
    id: "p5",
    category: "editorial",
    image: "/images/cta-bride.jpg",
    alt: "Bridal Editorial Portrait — Ayesha Juthani",
    aspectRatio: "landscape",
    isPlaceholder: false,
  },
  {
    id: "p6",
    category: "bridal",
    image: "/images/ig-1.jpg",
    alt: "Bridal Eye Makeup — Ayesha Juthani",
    aspectRatio: "square",
    isPlaceholder: false,
  },
  {
    id: "p7",
    category: "bridal",
    image: "/images/ig-2.jpg",
    alt: "Bridal Glow — Ayesha Juthani",
    aspectRatio: "square",
    isPlaceholder: false,
  },
  {
    id: "p8",
    category: "engagement",
    image: "/images/ig-3.jpg",
    alt: "Engagement Makeup Art — Ayesha Juthani",
    aspectRatio: "square",
    isPlaceholder: false,
  },
  {
    id: "p9",
    category: "reception",
    image: "/images/ig-4.jpg",
    alt: "Reception Bridal Beauty — Ayesha Juthani",
    aspectRatio: "square",
    isPlaceholder: false,
  },
  {
    id: "p10",
    category: "party",
    image: "/images/ig-5.jpg",
    alt: "Party Occasion Makeup — Ayesha Juthani",
    aspectRatio: "square",
    isPlaceholder: false,
  },
  {
    id: "p11",
    category: "editorial",
    image: "/images/ig-6.jpg",
    alt: "Editorial Bridal Style — Ayesha Juthani",
    aspectRatio: "square",
    isPlaceholder: false,
  },
  {
    id: "p12",
    category: "bridal",
    image: "/images/ig-7.jpg",
    alt: "Royal Indian Bride — Ayesha Juthani",
    aspectRatio: "square",
    isPlaceholder: false,
  },
];

export const testimonials = [
  {
    id: "t1",
    quote:
      "Ayesha made me feel so comfortable and listened to exactly what I wanted. The final look was beyond my expectations!",
    name: "— PRAJAKTA",
    type: "Bridal Client",
    isPlaceholder: false,
  },
  {
    id: "t2",
    quote:
      "My makeup stayed flawless the entire day and night. I felt like a queen on my wedding day. Thank you Ayesha!",
    name: "— RUTUJA",
    type: "Bridal Client",
    isPlaceholder: false,
  },
  {
    id: "t3",
    quote:
      "She is truly magical with her brushes! So professional, so calm and the results are always stunning.",
    name: "— ANKITA",
    type: "Bridal Client",
    isPlaceholder: false,
  },
];

export const instagramImages = [
  { id: "ig1", image: "/images/ig-1.jpg", alt: "Bridal Makeup 1" },
  { id: "ig2", image: "/images/ig-2.jpg", alt: "Bridal Makeup 2" },
  { id: "ig3", image: "/images/ig-3.jpg", alt: "Bridal Makeup 3" },
  { id: "ig4", image: "/images/ig-4.jpg", alt: "Bridal Makeup 4" },
  { id: "ig5", image: "/images/ig-5.jpg", alt: "Bridal Makeup 5" },
  { id: "ig6", image: "/images/ig-6.jpg", alt: "Bridal Makeup 6" },
  { id: "ig7", image: "/images/ig-7.jpg", alt: "Bridal Makeup 7" },
  { id: "ig8", image: "/images/ig-8.jpg", alt: "Bridal Makeup 8" },
];

export const featuredLooks = [
  {
    id: "fl1",
    number: "01",
    category: "BRIDAL",
    image: "/images/featured-1-bridal.jpg",
    alt: "01 BRIDAL",
  },
  {
    id: "fl2",
    number: "02",
    category: "ENGAGEMENT",
    image: "/images/featured-2-engagement.jpg",
    alt: "02 ENGAGEMENT",
  },
  {
    id: "fl3",
    number: "03",
    category: "RECEPTION",
    image: "/images/featured-3-reception.jpg",
    alt: "03 RECEPTION",
  },
];
