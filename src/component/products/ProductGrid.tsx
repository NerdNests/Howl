"use client";

import { AnimatePresence, motion } from "framer-motion";
import ProductCard from "./ProductCard";
import { ease } from "@/lib/motion";
import type { Product } from "@/lib/products";

export default function ProductGrid({ products }: { products: Product[] }) {
  return (
    <motion.div layout className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
      <AnimatePresence mode="popLayout">
        {products.map((p, i) => (
          <motion.div key={p.slug} layout initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 1, delay: (i % 4) * 0.1, ease }}>
            <ProductCard product={p} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
