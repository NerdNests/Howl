"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import Photo from "@/UI/Photo";
import QuantityStepper from "@/UI/QuantityStepper";
import { formatPrice } from "@/lib/format";
import { ease } from "@/lib/motion";
import { useStore } from "@/lib/store";

export default function CartLines({ onNavigate }: { onNavigate?: () => void }) {
  const { lines, setQty } = useStore();
  return (
    <ul>
      <AnimatePresence initial={false}>
        {lines.map((l) => (
          <motion.li key={`${l.slug}-${l.size}`} layout initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.6, ease }} className="flex gap-4 border-b border-gold/20 py-5">
            <Link href={`/products/${l.slug}`} onClick={onNavigate} className="relative h-28 w-24 shrink-0 overflow-hidden rounded-2xl">
              <Photo src={l.product.image} alt={l.product.name} sizes="96px" />
            </Link>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap justify-between gap-x-3">
                <p className="font-display text-2xl">{l.product.name}</p>
                <p className="tabular-nums">{formatPrice(l.product.price * l.qty)}</p>
              </div>
              <p className="mb-3 text-ivory/65">{l.size ? `Size ${l.size}` : "One size"}</p>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <QuantityStepper value={l.qty} label={l.product.name} onChange={(q) => setQty(l.slug, l.size, q)} />
                <button type="button" onClick={() => setQty(l.slug, l.size, 0)} className="underline underline-offset-4 hover:text-amber-bright">Remove</button>
              </div>
            </div>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
