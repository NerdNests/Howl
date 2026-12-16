import CollectionRail from "@/component/home/CollectionRail";
import HeroBanner from "@/component/home/HeroBanner";
import ProductSection from "@/component/products/ProductSection";
import { bestSellers, collections, inCollection, newArrivals } from "@/lib/products";

const tones = ["mocha", "deep", "gold", "mocha", "deep"] as const;

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <ProductSection title="New arrivals" href="/new-arrivals" products={newArrivals()} />
      <ProductSection title="Best sellers" tone="deep" href="/best-sellers" products={bestSellers()} />
      <CollectionRail />
      {collections.map((c, i) => (
        <ProductSection key={c.slug} title={c.name} tone={tones[i]} href={`/collections/${c.slug}`} products={inCollection(c.slug)} />
      ))}
    </>
  );
}
