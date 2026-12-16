"use client";

import EmptyState from "@/component/shared/EmptyState";
import ProductGrid from "@/component/products/ProductGrid";
import PageHeading from "@/UI/PageHeading";
import { products } from "@/lib/products";
import { useStore } from "@/lib/store";

export default function WishlistView() {
  const { wishlist, ready } = useStore();
  const saved = products.filter((p) => wishlist.includes(p.slug));
  return (
    <section className="wrap min-h-svh pb-28 pt-32">
      <PageHeading title="Wishlist" />
      {!ready ? null : saved.length ? <ProductGrid products={saved} /> : <EmptyState text="Nothing saved yet. Tap the heart on any product to keep it here." href="/products" cta="Browse products" />}
    </section>
  );
}
