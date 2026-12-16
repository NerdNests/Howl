import ProductGrid from "./ProductGrid";
import Button from "@/UI/Button";
import type { Product } from "@/lib/products";

const tones = { mocha: "bg-mocha", deep: "bg-mocha-deep", gold: "bg-gold-soft text-mocha-deep" };

export default function ProductSection({ title, products, href, tone = "mocha" }: { title: string; products: Product[]; href: string; tone?: keyof typeof tones }) {
  return (
    <section className={`py-20 lg:py-28 ${tones[tone]}`}>
      <div className="wrap">
        <div className={`mb-10 flex flex-wrap items-end justify-between gap-5 ${tone === "gold" ? "" : "text-gold"}`}>
          <h2 className="font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-none">{title}</h2>
          <Button href={href} variant="line">View all</Button>
        </div>
        <ProductGrid products={products.slice(0, 4)} />
      </div>
    </section>
  );
}
