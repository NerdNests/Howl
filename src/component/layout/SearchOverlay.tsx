"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { useEffect, useState } from "react";
import Icon from "@/UI/Icon";
import Photo from "@/UI/Photo";
import { formatPrice } from "@/lib/format";
import { ease } from "@/lib/motion";
import { products } from "@/lib/products";

export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const lenis = useLenis();
  const q = query.trim().toLowerCase();
  const results = q ? products.filter((p) => `${p.name} ${p.collection}`.toLowerCase().includes(q)).slice(0, 8) : [];

  useEffect(() => {
    if (!open) return;
    setQuery("");
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); lenis?.start(); };
  }, [open, lenis]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <AnimatePresence>
      {open && (
        <motion.div role="dialog" aria-modal="true" aria-label="Search products" data-lenis-prevent className="fixed inset-0 z-50 overflow-y-auto bg-mocha-deep/97 py-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
          <motion.div className="wrap" initial={{ y: -30 }} animate={{ y: 0 }} transition={{ duration: 0.8, ease }}>
            <div className="flex items-center gap-4 border-b border-gold/40 text-gold focus-within:border-amber-bright">
              <Icon name="search" />
              <input autoFocus type="search" aria-label="Search products" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search boots, bags, watches" className="h-20 min-w-0 flex-1 bg-transparent font-display text-3xl text-ivory placeholder:text-ivory/35 focus-visible:outline-none" />
              <button type="button" onClick={onClose} aria-label="Close search" className="grid size-11 place-items-center"><Icon name="close" /></button>
            </div>
            {q && results.length === 0 && <p className="mt-8">No products match “{query}”. Try a shorter word.</p>}
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {results.map((p) => (
                <li key={p.slug}>
                  <Link href={`/products/${p.slug}`} onClick={onClose} className="flex items-center gap-4 rounded-2xl p-2 hover:bg-gold/10">
                    <span className="relative size-20 shrink-0 overflow-hidden rounded-xl"><Photo src={p.image} alt="" sizes="80px" /></span>
                    <span><span className="block font-display text-2xl text-gold">{p.name}</span>{formatPrice(p.price)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
