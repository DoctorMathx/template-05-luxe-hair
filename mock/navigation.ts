import type { BlogPost, NavItem } from "@/lib/types";

export const announcementMessages = [
  "✨ Free delivery on orders above ₦50,000 — Nigeria-wide",
  "💕 Premium human hair wigs | Pay on delivery available in Lagos & Abuja",
  "🔥 Flash Sale: Up to 40% OFF — Limited stock remaining",
];

export const navItems: NavItem[] = [
  {
    label: "Shop by Style",
    children: [
      { label: "Glueless Wigs", href: "/collections/glueless-wigs" },
      { label: "HD Lace Wigs", href: "/collections/hd-lace-wigs" },
      { label: "13×4 & 13×6 Lace Front", href: "/collections/lace-front-wigs" },
      { label: "Bob & Short Wigs", href: "/collections/bob-wigs" },
      { label: "Extra Long Wigs", href: "/collections/straight-wigs" },
    ],
  },
  {
    label: "Shop by Texture",
    children: [
      { label: "Straight", href: "/collections/straight-wigs" },
      { label: "Body Wave", href: "/collections/body-wave" },
      { label: "Deep Wave", href: "/collections/lace-front-wigs" },
      { label: "Curly", href: "/collections/curly-wigs" },
      { label: "Water Wave", href: "/collections/glueless-wigs" },
    ],
  },
  {
    label: "Shop by Colour",
    children: [
      { label: "Natural Black", href: "/collections/straight-wigs" },
      { label: "613 Blonde", href: "/collections/colored-wigs" },
      { label: "Highlight / Balayage", href: "/collections/colored-wigs" },
      { label: "Ombre Brown", href: "/collections/colored-wigs" },
      { label: "99J Burgundy", href: "/collections/colored-wigs" },
    ],
  },
  { label: "New In", href: "/collections/new-arrivals" },
  { label: "Bestsellers", href: "/collections/bestsellers" },
  { label: "Sale", href: "/collections/sale" },
];

export const footerLinks = {
  shop: [
    { label: "New Arrivals", href: "/collections/new-arrivals" },
    { label: "Bestsellers", href: "/collections/bestsellers" },
    { label: "Glueless Wigs", href: "/collections/glueless-wigs" },
    { label: "Coloured Wigs", href: "/collections/colored-wigs" },
    { label: "Sale", href: "/collections/sale" },
  ],
  help: [
    { label: "FAQ", href: "/faq" },
    { label: "Shipping & Delivery", href: "/shipping" },
    { label: "Returns & Exchanges", href: "/returns" },
    { label: "Wig Length Guide", href: "/length-guide" },
    { label: "Contact Us", href: "/contact" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Blog & Tutorials", href: "/blog" },
    { label: "Wholesale", href: "/wholesale" },
    { label: "Affiliate Programme", href: "/affiliate" },
  ],
};

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-install-glueless-wig",
    title: "How to Install a Glueless Wig in Under 5 Minutes",
    excerpt: "Master the quickest, cleanest glueless wig install — no mess, no stress, no salon needed.",
    coverImage: "/images/wear-go-glueless-wig-2.webp",
    author: "Adaeze Williams",
    date: "May 10, 2026",
    readTime: "6 min read",
    tags: ["Tutorial", "Glueless", "Beginner"],
  },
  {
    slug: "best-wigs-for-nigerian-weather",
    title: "The Best Wig Textures for Nigeria's Hot & Humid Climate",
    excerpt: "Lagos humidity, Abuja heat — here's which textures thrive and which to avoid in Nigerian weather.",
    coverImage: "/images/pexels-photo-13221800.jpg",
    author: "Chiamaka Obi",
    date: "April 28, 2026",
    readTime: "5 min read",
    tags: ["Style Guide", "Nigeria", "Tips"],
  },
  {
    slug: "wig-care-guide-2026",
    title: "The Complete 2026 Wig Care & Maintenance Guide",
    excerpt: "Everything you need to keep your human hair wigs looking flawless for 2 years or more.",
    coverImage: "/images/pexels-photo-13221801.jpg",
    author: "Adaeze Williams",
    date: "April 15, 2026",
    readTime: "9 min read",
    tags: ["Care", "Maintenance", "Tips"],
  },
  {
    slug: "colored-wigs-guide-nigeria",
    title: "Coloured Wigs in Nigeria: Which Shades Suit Your Skin Tone",
    excerpt: "From 613 blonde to 99J burgundy — a guide to choosing the perfect colour for your complexion.",
    coverImage: "/images/honey-blonde-highlight-layer-cut-bob-wig-2.jpg",
    author: "Blessing Eze",
    date: "March 30, 2026",
    readTime: "7 min read",
    tags: ["Colour Guide", "Style", "Nigeria"],
  },
];

export const categoryTiles = [
  { label: "Glueless", image: "/images/wear-go-glueless-wig-1.webp", href: "/collections/glueless-wigs" },
  { label: "HD Lace", image: "/images/body-wave-hd-lace-wig-1.webp", href: "/collections/hd-lace-wigs" },
  { label: "Bob & Short", image: "/images/Short-Bob.jpg", href: "/collections/bob-wigs" },
  { label: "Coloured", image: "/images/honey-blonde-hd-lace-frontal-wig.jpg", href: "/collections/colored-wigs" },
  { label: "Curly", image: "/images/kinky-curly-bob-wear-go-wig-1.jpg", href: "/collections/curly-wigs" },
  { label: "Extra Long", image: "/images/long-straight-hair-wig.webp", href: "/collections/straight-wigs" },
];
