"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import ProductSection from "@/component/products/ProductSection";
import WishButton from "@/component/products/WishButton";
import Button from "@/UI/Button";
import { useFly } from "@/UI/FlyProvider";
import ProductGallery from "./ProductGallery";
import ProductReviews from "./ProductReviews";
import QuantityStepper from "@/UI/QuantityStepper";
import Reveal from "@/UI/Reveal";
import { formatPrice } from "@/lib/format";
import { getCollection, inCollection, type Product } from "@/lib/products";
import { useStore } from "@/lib/store";

export default function ProductDetailView({ product }: { product: Product }) {
  const { add } = useStore();
  const fly = useFly();
  const media = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [error, setError] = useState(false);
  const images = [...new Set([product.image, ...(product.hoverImage ? [product.hoverImage] : []), ...(product.gallery ?? [])])];
  const [selected, setSelected] = useState(0);
  const collection = getCollection(product.collection)!;

  const addToCart = () => {
    if (product.sizes.length && !size) return setError(true);
    add(product.slug, size, qty);
    fly(media.current, images[selected], "cart");
  };

  return (
    <>
      <section className="wrap grid items-start gap-10 pb-24 pt-28 lg:grid-cols-2 lg:gap-16">
        <ProductGallery
          name={product.name}
          images={images}
          selected={selected}
          onSelect={setSelected}
          media={media}
        />
        <Reveal>
          <Link href={`/collections/${collection.slug}`} className="text-gold underline underline-offset-4">{collection.name}</Link>
          <h1 className="mt-4 font-display text-[clamp(2.6rem,5vw,4.5rem)] leading-none text-gold">{product.name}</h1>
          <p className="mt-4 text-2xl tabular-nums">{formatPrice(product.price)}</p>
          <p className="mt-5 max-w-md text-lg text-ivory/85">{product.summary}</p>
          {product.sizes.length > 0 && (
            <fieldset className="mt-8">
              <legend className="mb-3">Size</legend>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button key={s} type="button" aria-pressed={s === size} onClick={() => { setSize(s); setError(false); }} className={`min-h-11 min-w-14 rounded-full border px-4 ${s === size ? "border-gold bg-gold text-mocha-deep" : "border-gold/40"}`}>{s}</button>
                ))}
              </div>
              {error && <p role="alert" className="mt-3 text-amber-bright">Choose a size to add this to your cart.</p>}
            </fieldset>
          )}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <QuantityStepper value={qty} label={product.name} onChange={(v) => setQty(Math.min(10, Math.max(1, v)))} />
            <Button onClick={addToCart}>Add to cart</Button>
            <WishButton slug={product.slug} name={product.name} image={images[selected]} from={media} />
          </div>
          <ul className="mt-10 border-t border-gold/25">
            {product.details.map((d) => <li key={d} className="border-b border-gold/25 py-3">{d}</li>)}
          </ul>
        </Reveal>
      </section>
      <ProductReviews slug={product.slug} />
      <ProductSection title="You may also like" tone="deep" href={`/collections/${collection.slug}`} products={inCollection(collection.slug).filter((p) => p.slug !== product.slug)} />
    </>
  );
}
