/**
 * AYESHA JUTHANI — Central Data Configuration
 *
 * ┌─────────────────────────────────────────────────────────────────┐
 * │  PLACEHOLDER CONTENT NOTICE                                      │
 * │  All content marked [PLACEHOLDER] should be replaced with        │
 * │  Ayesha's actual information before going live.                  │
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
  // [PLACEHOLDER] Replace with real WhatsApp number in format: 919XXXXXXXXX
  whatsapp: "https://wa.me/919000000000",
  // [PLACEHOLDER] Replace with real email
  email: "mailto:hello@ayeshajuthani.com",
  // [PLACEHOLDER] Replace with real email display
  emailDisplay: "hello@ayeshajuthani.com",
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
      "https://images.unsplash.com/photo-1614086138734-f76a50acf7a0?w=800&h=1000&fit=crop&q=80",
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
      "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800&h=1000&fit=crop&q=80",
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
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=1000&fit=crop&q=80",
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
      "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=800&h=1000&fit=crop&q=80",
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
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=1000&fit=crop&q=80",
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
  // [PLACEHOLDER] Replace image URLs with Ayesha's actual work
  isPlaceholder: boolean;
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: "p1",
    category: "bridal",
    image:
      "https://images.unsplash.com/photo-1614086138734-f76a50acf7a0?w=600&h=800&fit=crop&q=80",
    alt: "Bridal makeup look — [PLACEHOLDER: replace with Ayesha's work]",
    aspectRatio: "portrait",
    isPlaceholder: true,
  },
  {
    id: "p2",
    category: "bridal",
    image:
      "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=600&h=750&fit=crop&q=80",
    alt: "Classic bridal look — [PLACEHOLDER: replace with Ayesha's work]",
    aspectRatio: "portrait",
    isPlaceholder: true,
  },
  {
    id: "p3",
    category: "engagement",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=500&fit=crop&q=80",
    alt: "Engagement look — [PLACEHOLDER: replace with Ayesha's work]",
    aspectRatio: "landscape",
    isPlaceholder: true,
  },
  {
    id: "p4",
    category: "editorial",
    image:
      "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=600&h=900&fit=crop&q=80",
    alt: "Editorial makeup — [PLACEHOLDER: replace with Ayesha's work]",
    aspectRatio: "tall",
    isPlaceholder: true,
  },
  {
    id: "p5",
    category: "reception",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=600&fit=crop&q=80",
    alt: "Reception look — [PLACEHOLDER: replace with Ayesha's work]",
    aspectRatio: "square",
    isPlaceholder: true,
  },
  {
    id: "p6",
    category: "party",
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=800&fit=crop&q=80",
    alt: "Party look — [PLACEHOLDER: replace with Ayesha's work]",
    aspectRatio: "portrait",
    isPlaceholder: true,
  },
  {
    id: "p7",
    category: "bridal",
    image:
      "https://images.unsplash.com/photo-1604002396893-2d5f29e72a9c?w=600&h=750&fit=crop&q=80",
    alt: "Bridal portrait — [PLACEHOLDER: replace with Ayesha's work]",
    aspectRatio: "portrait",
    isPlaceholder: true,
  },
  {
    id: "p8",
    category: "engagement",
    image:
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?w=600&h=500&fit=crop&q=80",
    alt: "Engagement portrait — [PLACEHOLDER: replace with Ayesha's work]",
    aspectRatio: "landscape",
    isPlaceholder: true,
  },
  {
    id: "p9",
    category: "editorial",
    image:
      "https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=600&h=800&fit=crop&q=80",
    alt: "Editorial portrait — [PLACEHOLDER: replace with Ayesha's work]",
    aspectRatio: "portrait",
    isPlaceholder: true,
  },
  {
    id: "p10",
    category: "reception",
    image:
      "https://images.unsplash.com/photo-1588392382834-a891154bca4d?w=600&h=750&fit=crop&q=80",
    alt: "Reception makeup — [PLACEHOLDER: replace with Ayesha's work]",
    aspectRatio: "portrait",
    isPlaceholder: true,
  },
  {
    id: "p11",
    category: "party",
    image:
      "https://images.unsplash.com/photo-1625262759-b4d1cefba3f2?w=600&h=600&fit=crop&q=80",
    alt: "Party makeup — [PLACEHOLDER: replace with Ayesha's work]",
    aspectRatio: "square",
    isPlaceholder: true,
  },
  {
    id: "p12",
    category: "bridal",
    image:
      "https://images.unsplash.com/photo-1601576084861-5de423553c0f?w=600&h=900&fit=crop&q=80",
    alt: "Bridal detail — [PLACEHOLDER: replace with Ayesha's work]",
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
  // [PLACEHOLDER] Replace with real reviews
  isPlaceholder: boolean;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Client testimonial will appear here. Please replace with a verified real review from Ayesha's clients.",
    name: "— Client Name",
    type: "Bridal Client",
    isPlaceholder: true,
  },
  {
    id: "t2",
    quote:
      "Client testimonial will appear here. Please replace with a verified real review from Ayesha's clients.",
    name: "— Client Name",
    type: "Engagement Client",
    isPlaceholder: true,
  },
  {
    id: "t3",
    quote:
      "Client testimonial will appear here. Please replace with a verified real review from Ayesha's clients.",
    name: "— Client Name",
    type: "Reception Client",
    isPlaceholder: true,
  },
];

// ─── Instagram Gallery ────────────────────────────────────────────────────────

export const instagramImages = [
  {
    id: "ig1",
    image:
      "https://images.unsplash.com/photo-1614086138734-f76a50acf7a0?w=400&h=400&fit=crop&q=80",
    alt: "[PLACEHOLDER] Instagram post — replace with Ayesha's Instagram images",
    isPlaceholder: true,
  },
  {
    id: "ig2",
    image:
      "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400&h=400&fit=crop&q=80",
    alt: "[PLACEHOLDER] Instagram post — replace with Ayesha's Instagram images",
    isPlaceholder: true,
  },
  {
    id: "ig3",
    image:
      "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=400&h=400&fit=crop&q=80",
    alt: "[PLACEHOLDER] Instagram post — replace with Ayesha's Instagram images",
    isPlaceholder: true,
  },
  {
    id: "ig4",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop&q=80",
    alt: "[PLACEHOLDER] Instagram post — replace with Ayesha's Instagram images",
    isPlaceholder: true,
  },
  {
    id: "ig5",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=400&fit=crop&q=80",
    alt: "[PLACEHOLDER] Instagram post — replace with Ayesha's Instagram images",
    isPlaceholder: true,
  },
  {
    id: "ig6",
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=400&fit=crop&q=80",
    alt: "[PLACEHOLDER] Instagram post — replace with Ayesha's Instagram images",
    isPlaceholder: true,
  },
  {
    id: "ig7",
    image:
      "https://images.unsplash.com/photo-1604002396893-2d5f29e72a9c?w=400&h=400&fit=crop&q=80",
    alt: "[PLACEHOLDER] Instagram post — replace with Ayesha's Instagram images",
    isPlaceholder: true,
  },
  {
    id: "ig8",
    image:
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?w=400&h=400&fit=crop&q=80",
    alt: "[PLACEHOLDER] Instagram post — replace with Ayesha's Instagram images",
    isPlaceholder: true,
  },
];

// ─── Featured Looks ───────────────────────────────────────────────────────────

export const featuredLooks = [
  {
    id: "fl1",
    number: "01",
    category: "BRIDAL",
    image:
      "https://images.unsplash.com/photo-1614086138734-f76a50acf7a0?w=800&h=1000&fit=crop&q=80",
    alt: "Featured bridal look — [PLACEHOLDER]",
  },
  {
    id: "fl2",
    number: "02",
    category: "ENGAGEMENT",
    image:
      "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800&h=900&fit=crop&q=80",
    alt: "Featured engagement look — [PLACEHOLDER]",
  },
  {
    id: "fl3",
    number: "03",
    category: "RECEPTION",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=1100&fit=crop&q=80",
    alt: "Featured reception look — [PLACEHOLDER]",
  },
];
