import { collections } from "./products";

// Change the brand name, currency and delivery rules here.
export const site = {
  name: "Howl",
  tagline: "Clothing and accessories for the long evening",
  email: "hello@example.com",
  currency: "INR",
  locale: "en-IN",
  freeShippingFrom: 5000,
  shippingFee: 199,
  expressFee: 349,
} as const;

export const shippingMethods = [
  { id: "standard", name: "Standard delivery", eta: "3 to 7 working days" },
  { id: "express", name: "Express delivery", eta: "1 to 2 working days" },
] as const;

export type ShippingId = (typeof shippingMethods)[number]["id"];

export function shippingFee(method: ShippingId, subtotal: number) {
  if (subtotal === 0) return 0;
  if (method === "express") return site.expressFee;
  return subtotal >= site.freeShippingFrom ? 0 : site.shippingFee;
}

export const collectionLinks = [
  { href: "/collections", label: "All collections" },
  ...collections.map((c) => ({ href: `/collections/${c.slug}`, label: c.name })),
];

export const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/products", label: "All products" },
  { href: "/collections", label: "Collections" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact us" },
  { href: "/orders", label: "My orders" },
];
