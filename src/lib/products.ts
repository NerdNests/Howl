import { photo } from "./images";

export const collections = [
  { slug: "clothing", name: "Clothing", line: "Tees, layers and easy dresses.", image: photo("1489987707025-afc232f7ea0f") },
  { slug: "footwear", name: "Footwear", line: "Boots and sneakers for long walks.", image: photo("1608256246200-53e635b5b65f") },
  { slug: "bags", name: "Bags", line: "Carry it all, from desk to dusk.", image: photo("1473188588951-666fce8e7c68") },
  { slug: "watches", name: "Watches", line: "Quiet faces, good straps.", image: photo("1524805444758-089113d48a6d") },
  { slug: "accessories", name: "Accessories", line: "Eyewear and wallets to finish.", image: photo("1508296695146-257a814070b4") },
] as const;

export type CollectionSlug = (typeof collections)[number]["slug"];

export type Product = {
  slug: string;
  name: string;
  collection: CollectionSlug;
  price: number;
  image: string;
  /** Second photo shown on hover, such as a back or side view. */
  hoverImage?: string;
  gallery?: string[];
  summary: string;
  details: string[];
  sizes: string[];
  isNew: boolean;
  isBest: boolean;
};

const apparel = ["S", "M", "L", "XL"];
const shoes = ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10"];

type Row = [slug: string, name: string, price: number, image: string, summary: string, flags?: "new" | "best" | "both"];

function group(collection: CollectionSlug, sizes: string[], details: string[], rows: Row[]): Product[] {
  return rows.map(([slug, name, price, image, summary, flags]) => ({
    slug, name, collection, price, summary, details, sizes,
    image: photo(image),
    // Use focal crops until separate detail shots are available for the sample catalogue.
    gallery: [
      photo(image) + "?ar=4:5&crop=focalpoint&fp-x=0.5&fp-y=0.35&fp-z=1.65",
      photo(image) + "?ar=4:5&crop=focalpoint&fp-x=0.5&fp-y=0.65&fp-z=2",
    ],
    isNew: flags === "new" || flags === "both",
    isBest: flags === "best" || flags === "both",
  }));
}

// Sample catalogue. Replace with your database or CMS.
export const products: Product[] = [
  ...group("clothing", apparel, ["Soft, breathable fabric", "Regular fit", "Machine wash cold"], [
    ["everyday-tee", "Everyday crew tee", 999, "1581655353564-df123a1eb820", "A clean crew neck that holds its shape wash after wash.", "best"],
    ["copper-bomber", "Copper bomber jacket", 4999, "1591047139829-d91aecb6caea", "A light bomber in warm brown, made for cool evenings.", "both"],
    ["studio-hoodie", "Studio pullover hoodie", 2499, "1556821840-3a63f95609a7", "A brushed pullover with a roomy hood and front pocket."],
    ["breeze-dress", "Breeze day dress", 3299, "1763604996066-73160867c1fc", "An easy dress with a soft drape for warm days.", "new"],
  ]),
  ...group("footwear", shoes, ["Cushioned insole", "Grippy outsole", "Wipe clean"], [
    ["ridge-boot", "Ridge lace-up boot", 5499, "1608256246200-53e635b5b65f", "A brown lace-up boot that looks better with wear.", "best"],
    ["night-boot", "Nightfall leather boot", 5999, "1605732440685-d0654d81aa30", "A black boot with a clean profile and sturdy sole.", "new"],
    ["cedar-chelsea", "Cedar Chelsea boot", 5299, "1777987601423-f350ac29b3e9", "Pull-on ease with elastic sides and a warm brown finish.", "new"],
    ["court-sneaker", "Court low sneaker", 3799, "1600269452121-4f2416e55c28", "A white low-top that goes with almost everything."],
  ]),
  ...group("bags", [], ["Lined interior", "Inside zip pocket", "Adjustable or top handle"], [
    ["den-handbag", "Den handbag", 6499, "1598532163257-ae3c6b2524b6", "A structured brown handbag with room for daily things.", "best"],
    ["trail-sling", "Trail sling bag", 3499, "1600857062241-98e5dba7f214", "A compact sling that keeps your hands free."],
    ["mist-satchel", "Mist buckle satchel", 4799, "1605733513597-a8f8341084e6", "A grey satchel with warm gold buckles.", "new"],
    ["ember-backpack", "Ember backpack", 4299, "1622560480654-d96214fdc887", "A deep red backpack with a slim, tidy shape."],
  ]),
  ...group("watches", [], ["Analog movement", "Splash resistant", "Gift box included"], [
    ["meridian-watch", "Meridian classic watch", 7999, "1523170335258-f5ed11844a49", "A clear dial and a case that sits neatly on the wrist.", "best"],
    ["harbor-chrono", "Harbor chronograph", 9499, "1524805444758-089113d48a6d", "A silver chronograph on a brown leather strap.", "both"],
    ["onyx-chrono", "Onyx chronograph", 8999, "1622434641406-a158123450f9", "Black and silver with three working sub-dials."],
    ["silverline-watch", "Silverline watch", 6999, "1620625515032-6ed0c1790c75", "A round silver watch for office and evening.", "new"],
  ]),
  ...group("accessories", [], ["Everyday size", "Protective pouch or box", "Wipe with a soft cloth"], [
    ["halo-sunglasses", "Halo frame sunglasses", 1899, "1508296695146-257a814070b4", "Smoke lenses in a light, pale frame.", "new"],
    ["aviator-gold", "Gold aviator sunglasses", 2299, "1611824204322-24963b44d68b", "A slim gold aviator with a timeless outline.", "best"],
    ["bifold-wallet", "Saddle bifold wallet", 1599, "1624538000860-24716b9050f2", "A brown bifold that slips into any pocket.", "best"],
    ["slate-wallet", "Slate leather wallet", 1499, "1579014134953-1580d7f123f3", "A black wallet with space for cards and notes."],
  ]),
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);
export const inCollection = (slug: string) => products.filter((p) => p.collection === slug);
export const newArrivals = () => products.filter((p) => p.isNew);
export const bestSellers = () => products.filter((p) => p.isBest);
