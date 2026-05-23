import type { Collection } from "@/lib/types";

export const collections: Collection[] = [
  {
    id: "col-001",
    slug: "new-arrivals",
    name: "New Arrivals",
    description: "The freshest pieces, just landed — be the first to wear the latest styles.",
    heroImage: "/images/pexels-photo-13221799.jpg",
    productIds: ["prod-003", "prod-004", "prod-006", "prod-007", "prod-011", "prod-013", "prod-015", "prod-016"],
  },
  {
    id: "col-002",
    slug: "glueless-wigs",
    name: "Glueless Wigs",
    description: "Wear-and-go luxury. No glue, no fuss — just flawless hair in minutes.",
    heroImage: "/images/wear-go-glueless-wig-1.webp",
    productIds: ["prod-001", "prod-006", "prod-007", "prod-008", "prod-011", "prod-013", "prod-015", "prod-016"],
  },
  {
    id: "col-003",
    slug: "hd-lace-wigs",
    name: "HD Lace Wigs",
    description: "Ultra-thin HD lace that melts seamlessly into every skin tone for an invisible finish.",
    heroImage: "/images/body-wave-hd-lace-wig-1.webp",
    productIds: ["prod-001", "prod-002", "prod-003", "prod-005", "prod-009"],
  },
  {
    id: "col-004",
    slug: "lace-front-wigs",
    name: "13×4 & 13×6 Lace Front",
    description: "Maximum styling versatility with our wide lace frontal collection.",
    heroImage: "/images/pore-bleached-knots-13x4-hd-full-frontal-wig-1-1.jpg",
    productIds: ["prod-001", "prod-003", "prod-005", "prod-009", "prod-010", "prod-012", "prod-014"],
  },
  {
    id: "col-005",
    slug: "bob-wigs",
    name: "Bob & Short Wigs",
    description: "Chic, sleek, and effortlessly modern — short hair, bold statement.",
    heroImage: "/images/Short-Bob.jpg",
    productIds: ["prod-008"],
  },
  {
    id: "col-006",
    slug: "colored-wigs",
    name: "Coloured Wigs",
    description: "From sun-kissed highlights to bold 613 blonde and deep 99J burgundy.",
    heroImage: "/images/honey-blonde-hd-lace-frontal-wig.jpg",
    productIds: ["prod-005", "prod-006", "prod-011", "prod-013"],
  },
  {
    id: "col-007",
    slug: "curly-wigs",
    name: "Curly Wigs",
    description: "Defined, bouncy curls that celebrate texture and natural beauty.",
    heroImage: "/images/kinky-curly-bob-wear-go-wig-1.jpg",
    productIds: ["prod-004", "prod-009"],
  },
  {
    id: "col-008",
    slug: "straight-wigs",
    name: "Straight Wigs",
    description: "Bone straight perfection — sleek, shiny, and strikingly elegant.",
    heroImage: "/images/straight-hd-lace-wig-1.webp",
    productIds: ["prod-002", "prod-008", "prod-012", "prod-014"],
  },
  {
    id: "col-009",
    slug: "body-wave",
    name: "Body Wave",
    description: "Soft, flowing waves with the most natural-looking movement.",
    heroImage: "/images/balayage-highlight-glueless-wig.jpg",
    productIds: ["prod-001", "prod-005", "prod-006", "prod-010", "prod-011", "prod-013", "prod-016"],
  },
  {
    id: "col-010",
    slug: "bestsellers",
    name: "Bestsellers",
    description: "The wigs our customers love most — tried, tested, and adored.",
    heroImage: "/images/pexels-photo-13221802.jpg",
    productIds: ["prod-001", "prod-002", "prod-005", "prod-007", "prod-008", "prod-009", "prod-015", "prod-016"],
  },
  {
    id: "col-011",
    slug: "sale",
    name: "Sale",
    description: "Premium quality at exceptional prices — because everyone deserves luxe hair.",
    heroImage: "/images/upgrade-6x5-pre-cut-everything-wear-go-glueless-wig-2.jpg",
    productIds: ["prod-001", "prod-002", "prod-003", "prod-005", "prod-008", "prod-009", "prod-012", "prod-016"],
  },
];

export function getCollectionBySlug(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug);
}
