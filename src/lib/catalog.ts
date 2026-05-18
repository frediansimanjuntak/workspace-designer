// Product catalog — real items & indicative weekly rental pricing
// sourced from monis.rent (Bali). Prices in USD / week.

export type Category = "desk" | "chair" | "monitor" | "lamp" | "plant" | "laptop" | "extra";

export interface Product {
  id: string;
  name: string;
  category: Category;
  pricePerWeek: number;
  blurb: string;
  url?: string;
  // visual tuning hooks consumed by the SVG renderer
  variant?: string;
}

export const CATEGORIES: { key: Category; label: string; required?: boolean; multi?: boolean }[] = [
  { key: "desk", label: "Desks", required: true },
  { key: "chair", label: "Chairs", required: true },
  { key: "monitor", label: "Monitors", multi: true },
  { key: "laptop", label: "Computers" },
  { key: "lamp", label: "Lighting" },
  { key: "plant", label: "Plants" },
  { key: "extra", label: "Accessories", multi: true },
];

export const PRODUCTS: Product[] = [
  // ---- DESKS ----
  {
    id: "desk-electric",
    name: "Electrical Adjustable Desk",
    category: "desk",
    pricePerWeek: 14,
    blurb: "Electric sit-stand, 70–118cm, quiet motor, spacious top.",
    url: "https://www.monis.rent/products/electrical-adjustable-desk",
    variant: "electric",
  },
  {
    id: "desk-mechanical",
    name: "Mechanical Adjustable Desk",
    category: "desk",
    pricePerWeek: 9,
    blurb: "Crank height 70–120cm, no power needed, solid wooden top.",
    url: "https://www.monis.rent/products/adjustable-wooden-desk",
    variant: "wood",
  },

  // ---- CHAIRS ----
  {
    id: "chair-ergo",
    name: "Ergonomic Office Chair",
    category: "chair",
    pricePerWeek: 8,
    blurb: "Mesh back, 4D armrests, lumbar support, reclining lock.",
    url: "https://www.monis.rent/products/ergonomic-office-chair",
    variant: "ergo",
  },
  {
    id: "chair-task",
    name: "Compact Task Chair",
    category: "chair",
    pricePerWeek: 5,
    blurb: "Lightweight everyday seat, breathable, smooth casters.",
    variant: "task",
  },

  // ---- MONITORS ----
  {
    id: "mon-24",
    name: '24" Full HD Office Monitor',
    category: "monitor",
    pricePerWeek: 6,
    blurb: "Xiaomi A24i, 144Hz IPS, 99% sRGB — crisp everyday display.",
    url: "https://www.monis.rent/products/24-full-hd-office-monitor-a24i-2026",
    variant: "flat",
  },
  {
    id: "mon-27-4k",
    name: '27" 4K Multimedia Monitor',
    category: "monitor",
    pricePerWeek: 9,
    blurb: "Redmi 27\" 4K, USB-C, HDR, 95% DCI-P3.",
    url: "https://www.monis.rent/products/27-4-k-multimedia-monitor",
    variant: "flat",
  },
  {
    id: "mon-34-curved",
    name: '34" 4K Curved Gaming Monitor',
    category: "monitor",
    pricePerWeek: 12,
    blurb: "Xiaomi 34\" ultrawide curved, 180Hz, WQHD 3440×1440.",
    url: "https://www.monis.rent/products/34-4-k-curved-monitor-180-hz",
    variant: "curved",
  },
  {
    id: "mon-studio",
    name: '27" 5K Apple Studio Display',
    category: "monitor",
    pricePerWeek: 22,
    blurb: "5K Retina, P3, 600 nits, the gold standard.",
    url: "https://www.monis.rent/products/apple-studio-display",
    variant: "flat",
  },

  // ---- LAPTOPS / COMPUTERS ----
  {
    id: "mac-mini",
    name: "Apple Mac Mini M4",
    category: "laptop",
    pricePerWeek: 16,
    blurb: "M4, 16GB, 256GB SSD — tiny powerhouse.",
    url: "https://www.monis.rent/products/apple-mac-mini-m4",
    variant: "mini",
  },
  {
    id: "macbook",
    name: "Apple MacBook Neo",
    category: "laptop",
    pricePerWeek: 18,
    blurb: '13" Liquid Retina, A18 Pro, ultra-light.',
    url: "https://www.monis.rent/products/apple-mac-book-neo",
    variant: "laptop",
  },

  // ---- LAMPS ----
  {
    id: "lamp-smart",
    name: "Smart LED Desk Lamp 1S",
    category: "lamp",
    pricePerWeek: 4,
    blurb: "520lm, 2600–5000K, 4 modes, app & voice control.",
    url: "https://www.monis.rent/products/smart-led-desk-lamp-1-s",
    variant: "smart",
  },
  {
    id: "lamp-hue",
    name: "Hue Signe Gradient Lamp",
    category: "lamp",
    pricePerWeek: 7,
    blurb: "Multicolour gradient ambient light, app controlled.",
    url: "https://www.monis.rent/products/hue-signe-gradient-lamp",
    variant: "gradient",
  },

  // ---- PLANTS ----
  {
    id: "plant-leafy",
    name: "Leafy Desk Plant",
    category: "plant",
    pricePerWeek: 2,
    blurb: "A little green company for your focus hours.",
    variant: "leafy",
  },
  {
    id: "plant-tall",
    name: "Tall Floor Plant",
    category: "plant",
    pricePerWeek: 3,
    blurb: "Statement greenery for the corner of the room.",
    variant: "tall",
  },

  // ---- ACCESSORIES (extras) ----
  {
    id: "kb",
    name: "Logitech MX Keyboard",
    category: "extra",
    pricePerWeek: 3,
    blurb: "Wireless, Easy-Switch across 3 devices.",
    url: "https://www.monis.rent/products/logitech-mx-keyboard",
    variant: "keyboard",
  },
  {
    id: "mouse",
    name: "Logitech MX Master 3S",
    category: "extra",
    pricePerWeek: 2,
    blurb: "8000 DPI, ergonomic, 70-day battery.",
    url: "https://www.monis.rent/products/logitech-mx-master-mouse-s3",
    variant: "mouse",
  },
  {
    id: "webcam",
    name: "Logitech 4K Webcam",
    category: "extra",
    pricePerWeek: 3,
    blurb: "Brio 4K, HDR, noise-cancelling mic.",
    url: "https://www.monis.rent/products/logitech-4-k-webcam",
    variant: "webcam",
  },
  {
    id: "speaker",
    name: "Marshall Woburn III",
    category: "extra",
    pricePerWeek: 9,
    blurb: "110W Bluetooth speaker — workday soundtrack.",
    url: "https://www.monis.rent/products/marshall-woburn-ii-bluetooth",
    variant: "speaker",
  },
  {
    id: "coffee",
    name: "Nespresso Essenza Machine",
    category: "extra",
    pricePerWeek: 5,
    blurb: "19-bar espresso, 25s heat-up. Fuel included (not really).",
    url: "https://www.monis.rent/products/nespresso-essenza-coffee-machine",
    variant: "coffee",
  },
];

export const byId = (id: string) => PRODUCTS.find((p) => p.id === id);
export const byCategory = (c: Category) => PRODUCTS.filter((p) => p.category === c);
