"use client";

import Link from "next/link";
import { useState } from "react";
import ProductGrid from "./ProductGrid";
import Embers from "@/UI/Embers";
import PageHeading from "@/UI/PageHeading";
import { collections, products } from "@/lib/products";

type Scope = { collection?: string; only?: "new" | "best" };

export default function ListingView({ title, intro, collection, only }: Scope & { title: string; intro?: string }) {
  const [sort, setSort] = useState("featured");
  const list = products.filter((p) => (!collection || p.collection === collection) && (only !== "new" || p.isNew) && (only !== "best" || p.isBest));
  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);
  const tabs = [{ href: "/products", label: "All", on: !collection && !only }, ...collections.map((c) => ({ href: `/collections/${c.slug}`, label: c.name, on: collection === c.slug }))];

  return (
    <section className="relative min-h-svh pb-32 pt-32">
      <Embers count={35} />
      <div className="wrap relative">
        <PageHeading title={title} intro={intro} />
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Filter by collection" className="flex flex-wrap gap-2">
            {tabs.map((t) => (
              <Link key={t.href} href={t.href} aria-current={t.on ? "page" : undefined} className={`rounded-full border px-5 py-2.5 transition-colors ${t.on ? "border-gold bg-gold text-mocha-deep" : "border-gold/35 text-gold hover:border-gold"}`}>{t.label}</Link>
            ))}
          </nav>
          <label className="flex items-center gap-3 text-gold">
            Sort by
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full border border-gold/40 bg-mocha-deep px-4 py-2.5 text-ivory">
              <option value="featured">Featured</option>
              <option value="low">Price, low to high</option>
              <option value="high">Price, high to low</option>
            </select>
          </label>
        </div>
        <ProductGrid products={list} />
      </div>
    </section>
  );
}
