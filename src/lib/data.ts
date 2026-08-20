/**
 * AYESHA JUTHANI — Central Data Configuration
 *
 * ┌─────────────────────────────────────────────────────────────────┐
 * │  PLACEHOLDER CONTENT NOTICE                                      │
 * │  All content marked [PLACEHOLDER] should be replaced with        │
 * │  Ayesha's actual information before going live.                  │
 * │                                                                  │
 * │  Images: Replace Unsplash URLs with Ayesha's actual photos       │
 * │  WhatsApp: Replace phone number with Ayesha's real number        │
 * │  Email: Replace with Ayesha's real email                         │
 * └─────────────────────────────────────────────────────────────────┘
 */

// ─── Site Config ────────────────────────────────────────────────────────────

export const siteConfig = {
  name: "Ayesha Juthani",
  title: "Ayesha Juthani | Luxury Bridal Makeup Artist",
  tagline: "Makeup Artist",
  description:
    "Crafting looks as unique as you. Luxury bridal, engagement, and editorial makeup artistry.",
  instagram: "https://www.instagram.com/makeupartist_ayesha_juthani/",
  instagramHandle: "@makeupartist_ayesha_juthani",
  // [PLACEHOLDER] Replace with Ayesha's real WhatsApp number format: 91XXXXXXXXXX
  whatsappNumber: "919000000000",
  whatsapp: "https://wa.me/919000000000",
  // [PLACEHOLDER] Replace with Ayesha's real email
  email: "mailto:hello@ayeshajuthani.com",
  emailDisplay: "hello@ayeshajuthani.com",
  // [PLACEHOLDER] Update with real location
  location: "Pune | Mumbai | Travel Worldwide",
};

// ─── Navigation ─────────────────────────────────────────────────────────────

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
];

// ─── Services ────────────────────────────────────────────────────────────────

export const services = [
  {
    id: "bridal",
    number: "01",
    title: "Bridal",
    shortDescription:
      "A timeless look crafted for the most important day of your life. Every detail perfected.",
    description:
      "Your bridal look is the most significant beauty moment of your life. I work closely with you to understand your personality, your outfit, your vision — and create a look that feels authentically you. From the first trial to the final touch, every detail is considered.",
    image:
      "https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=800&h=1000&fit=crop&q=85",
    category: "bridal",
  },
  {
    id: "engagement",
    number: "02",
    title: "Engagement",
    shortDescription:
      "Elegant, romantic looks that celebrate the beginning of your forever.",
    description:
      "Your engagement is a celebration of love and new beginnings. I create soft, romantic, and glowing looks that photograph beautifully and feel effortlessly elegant for every ceremony, from roka to ring exchange.",
    image:
      "https://images.unsplash.com/photo-1617514025823-a13c2a9a1cd2?w=800&h=1000&fit=crop&q=85",
    category: "engagement",
  },
  {
    id: "reception",
    number: "03",
    title: "Reception",
    shortDescription:
      "Bold, luminous and camera-ready for your grand celebration.",
    description:
      "The reception is your moment to shine. I create looks that are bold, luminous, and designed to last all evening while you dance, laugh, and celebrate with the people you love most.",
    image:
      "https://images.unsplash.com/photo-1614339686402-e2dc0e5db8be?w=800&h=1000&fit=crop&q=85",
    category: "reception",
  },
  {
    id: "party",
    number: "04",
    title: "Party",
    shortDescription:
      "From mehendi to cocktail evenings — glamorous looks for every occasion.",
    description:
      "Every celebration deserves a perfect look. Whether it's a mehendi morning, a sangeet night, or a cocktail evening, I tailor your makeup to the mood of each unique event.",
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&h=1000&fit=crop&q=85",
    category: "party",
  },
  {
    id: "pre-wedding",
    number: "05",
    title: "Pre-Wedding",
    shortDescription:
      "Editorial looks for your pre-wedding shoots and portfolio sessions.",
    description:
      "Pre-wedding shoots are a chance to create stunning editorial imagery. I design looks that are cinematic and photogenic — capturing the essence of you and your story before the big day begins.",
    image:
      "https://images.unsplash.com/photo-1632168844625-5f69a79deecf?w=800&h=1000&fit=crop&q=85",
    category: "pre-wedding",
  },
];

// ─── Portfolio ────────────────────────────────────────────────────────────────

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
    image:
      "https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=600&h=800&fit=crop&q=85",
    alt: "Indian bridal makeup look — Ayesha Juthani",
    aspectRatio: "portrait",
    isPlaceholder: true,
  },
  {
    id: "p2",
    category: "bridal",
    image:
      "https://images.unsplash.com/photo-1617514025823-a13c2a9a1cd2?w=600&h=750&fit=crop&q=85",
    alt: "Classic Indian bridal look — Ayesha Juthani",
    aspectRatio: "portrait",
    isPlaceholder: true,
  },
  {
    id: "p3",
    category: "engagement",
    image:
      "https://images.unsplash.com/photo-1614339686402-e2dc0e5db8be?w=600&h=500&fit=crop&q=85",
    alt: "Engagement makeup look — Ayesha Juthani",
    aspectRatio: "landscape",
    isPlaceholder: true,
  },
  {
    id: "p4",
    category: "editorial",
    image:
      "https://images.unsplash.com/photo-1632168844625-5f69a79deecf?w=600&h=900&fit=crop&q=85",
    alt: "Editorial makeup — Ayesha Juthani",
    aspectRatio: "tall",
    isPlaceholder: true,
  },
  {
    id: "p5",
    category: "reception",
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&h=600&fit=crop&q=85",
    alt: "Reception look — Ayesha Juthani",
    aspectRatio: "square",
    isPlaceholder: true,
  },
  {
    id: "p6",
    category: "party",
    image:
      "https://images.unsplash.com/photo-1594897030264-ab7d87efc473?w=600&h=800&fit=crop&q=85",
    alt: "Party look — Ayesha Juthani",
    aspectRatio: "portrait",
    isPlaceholder: true,
  },
  {
    id: "p7",
    category: "bridal",
    image:
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=600&h=750&fit=crop&q=85",
    alt: "Bridal portrait — Ayesha Juthani",
    aspectRatio: "portrait",
    isPlaceholder: true,
  },
  {
    id: "p8",
    category: "engagement",
    image:
      "https://images.unsplash.com/photo-1599842057874-37393e9342df?w=600&h=500&fit=crop&q=85",
    alt: "Engagement portrait — Ayesha Juthani",
    aspectRatio: "landscape",
    isPlaceholder: true,
  },
  {
    id: "p9",
    category: "editorial",
    image:
      "https://images.unsplash.com/photo-1535268647677-300dbf3d78d1?w=600&h=800&fit=crop&q=85",
    alt: "Editorial portrait — Ayesha Juthani",
    aspectRatio: "portrait",
    isPlaceholder: true,
  },
  {
    id: "p10",
    category: "reception",
    image:
      "https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=600&h=750&fit=crop&q=85",
    alt: "Reception makeup — Ayesha Juthani",
    aspectRatio: "portrait",
    isPlaceholder: true,
  },
  {
    id: "p11",
    category: "party",
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&h=600&fit=crop&q=85",
    alt: "Party makeup — Ayesha Juthani",
    aspectRatio: "square",
    isPlaceholder: true,
  },
  {
    id: "p12",
    category: "bridal",
    image:
      "https://images.unsplash.com/photo-1614339686402-e2dc0e5db8be?w=600&h=900&fit=crop&q=85",
    alt: "Bridal detail — Ayesha Juthani",
    aspectRatio: "tall",
    isPlaceholder: true,
  },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  type: string;
  isPlaceholder: boolean;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Ayesha made me feel so comfortable and listened to exactly what I wanted. The final look was beyond my expectations!",
    name: "— Prajakta",
    type: "Bridal Client",
    isPlaceholder: true,
  },
  {
    id: "t2",
    quote:
      "My makeup stayed flawless the entire day and night. I felt like a queen on my wedding day. Thank you Ayesha!",
    name: "— Rutuja",
    type: "Bridal Client",
    isPlaceholder: true,
  },
  {
    id: "t3",
    quote:
      "She is truly magical with her brushes! So professional, so calm and the results are always stunning.",
    name: "— Ankita",
    type: "Reception Client",
    isPlaceholder: true,
  },
];

// ─── Instagram Gallery ────────────────────────────────────────────────────────

export const instagramImages = [
  {
    id: "ig1",
    image: "https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=400&h=400&fit=crop&q=80",
    alt: "Indian bridal makeup — Ayesha Juthani",
    isPlaceholder: true,
  },
  {
    id: "ig2",
    image: "https://images.unsplash.com/photo-1617514025823-a13c2a9a1cd2?w=400&h=400&fit=crop&q=80",
    alt: "Bridal look by Ayesha Juthani",
    isPlaceholder: true,
  },
  {
    id: "ig3",
    image: "https://images.unsplash.com/photo-1614339686402-e2dc0e5db8be?w=400&h=400&fit=crop&q=80",
    alt: "Bridal makeup — Ayesha Juthani",
    isPlaceholder: true,
  },
  {
    id: "ig4",
    image: "https://images.unsplash.com/photo-1632168844625-5f69a79deecf?w=400&h=400&fit=crop&q=80",
    alt: "Indian bride makeup — Ayesha Juthani",
    isPlaceholder: true,
  },
  {
    id: "ig5",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop&q=80",
    alt: "Bridal look by Ayesha Juthani",
    isPlaceholder: true,
  },
  {
    id: "ig6",
    image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=400&h=400&fit=crop&q=80",
    alt: "Indian bridal portrait — Ayesha Juthani",
    isPlaceholder: true,
  },
  {
    id: "ig7",
    image: "https://images.unsplash.com/photo-1594897030264-ab7d87efc473?w=400&h=400&fit=crop&q=80",
    alt: "Bridal makeup art — Ayesha Juthani",
    isPlaceholder: true,
  },
  {
    id: "ig8",
    image: "https://images.unsplash.com/photo-1599842057874-37393e9342df?w=400&h=400&fit=crop&q=80",
    alt: "Bridal elegance — Ayesha Juthani",
    isPlaceholder: true,
  },
];

// ─── Featured Looks ───────────────────────────────────────────────────────────

export const featuredLooks = [
  {
    id: "fl1",
    number: "01",
    category: "BRIDAL",
    image: "https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=800&h=1000&fit=crop&q=85",
    alt: "Featured Indian bridal look — Ayesha Juthani",
  },
  {
    id: "fl2",
    number: "02",
    category: "ENGAGEMENT",
    image: "https://images.unsplash.com/photo-1617514025823-a13c2a9a1cd2?w=800&h=900&fit=crop&q=85",
    alt: "Featured engagement look — Ayesha Juthani",
  },
  {
    id: "fl3",
    number: "03",
    category: "RECEPTION",
    image: "https://images.unsplash.com/photo-1614339686402-e2dc0e5db8be?w=800&h=1100&fit=crop&q=85",
    alt: "Featured reception look — Ayesha Juthani",
  },
];
