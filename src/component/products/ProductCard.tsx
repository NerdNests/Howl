"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import WishButton from "./WishButton";
import { useFly } from "@/UI/FlyProvider";
import Icon from "@/UI/Icon";
import Photo from "@/UI/Photo";
import { formatPrice } from "@/lib/format";
import { getCollection, type Product } from "@/lib/products";
import { useStore } from "@/lib/store";

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useStore();
  const fly = useFly();
  const media = useRef<HTMLDivElement>(null);
  const [picking, setPicking] = useState(false);
  const href = `/products/${product.slug}`;
  const sized = product.sizes.length > 0;
  const tag = product.isNew ? "New" : product.isBest ? "Best seller" : null;

  const addToCart = (size: string) => {
    add(product.slug, size);
    fly(media.current, product.image, "cart");
    setPicking(false);
  };

  // Touch screens open the panel with the cart button; a mouse or keyboard reveals it on hover or focus.
  const panel = `absolute inset-x-2 bottom-2 rounded-2xl bg-mocha-deep/92 p-2.5 backdrop-blur-sm transition-all duration-500
    ${picking ? "visible translate-y-0 opacity-100" : "translate-y-4 opacity-0 pointer-coarse:invisible"}
    pointer-fine:group-hover:translate-y-0 pointer-fine:group-hover:opacity-100 group-has-focus-visible:translate-y-0 group-has-focus-visible:opacity-100`;

  return (
    <article className="group flex h-full flex-col rounded-[1.75rem] border border-gold/20 bg-mocha-deep p-2 text-ivory shadow-lg shadow-black/15 transition-all duration-700 hover:-translate-y-2 hover:border-gold/70 hover:shadow-2xl hover:shadow-black/35">
      <div ref={media} className="relative aspect-[3/4] overflow-hidden rounded-[1.35rem] bg-mocha-soft">
        <Link href={href} aria-label={product.name} className="absolute inset-0">
          <Photo src={product.image} alt={product.name} />
          {/* Second image: your own shot if set, otherwise a close-up of the same photo. */}
          <span className="absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-has-focus-visible:opacity-100">
            <span className={`absolute inset-0 transition-transform duration-[1600ms] ease-out ${product.hoverImage ? "scale-100 group-hover:scale-105" : "scale-150 group-hover:scale-[1.85]"}`}>
              <Photo src={product.hoverImage ?? product.image} alt="" sizes="(min-width: 1024px) 40vw, 80vw" />
            </span>
          </span>
        </Link>
        <span aria-hidden className="pointer-events-none absolute inset-2 rounded-2xl border border-gold/0 transition-colors duration-700 group-hover:border-gold/60" />
        {tag && <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-sm text-mocha-deep">{tag}</span>}
        <WishButton slug={product.slug} name={product.name} image={product.image} from={media} className="absolute right-2 top-2" />

        {!picking && (
          <button type="button" onClick={() => (sized ? setPicking(true) : addToCart(""))} aria-label={`Add ${product.name} to cart`} className="absolute bottom-2 right-2 hidden size-11 place-items-center rounded-full bg-amber pointer-coarse:grid">
            <Icon name="cart" className="size-5" />
          </button>
        )}
        <div className={panel}>
          {sized ? (
            <>
              <div className="mb-2 flex items-center justify-between text-sm text-gold">
                <span>Add your size to cart</span>
                <button type="button" onClick={() => setPicking(false)} aria-label="Close sizes" className="hidden pointer-coarse:block"><Icon name="close" className="size-4" /></button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {product.sizes.map((s) => (
                  <button key={s} type="button" onClick={() => addToCart(s)} aria-label={`Add size ${s} to cart`} className="h-9 min-w-9 flex-1 rounded-full border border-gold/40 text-sm transition-colors hover:border-amber hover:bg-amber">
                    {s.replace("UK ", "")}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <button type="button" onClick={() => addToCart("")} className="flex h-10 w-full items-center justify-center gap-2 rounded-full bg-amber transition-colors hover:bg-amber-deep">
              <Icon name="cart" className="size-5" /> Add to cart
            </button>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col px-2 pb-2 pt-3">
        <p className="text-sm text-ivory/55">{getCollection(product.collection)?.name}</p>
        <h3 className="font-display text-xl leading-tight text-gold sm:text-2xl"><Link href={href}>{product.name}</Link></h3>
        <p className="mt-auto pt-2 text-lg tabular-nums">{formatPrice(product.price)}</p>
      </div>
    </article>
  );
}
