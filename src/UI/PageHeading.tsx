"use client";

import { motion } from "framer-motion";
import { ease } from "@/lib/motion";

export default function PageHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <header className="mb-12">
      <h1 className="overflow-hidden pb-2 font-display text-[clamp(2.8rem,7vw,6rem)] leading-none text-gold">
        <motion.span className="block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1.3, ease }}>{title}</motion.span>
      </h1>
      {intro && <p className="mt-3 max-w-xl text-lg text-ivory/80">{intro}</p>}
    </header>
  );
}
