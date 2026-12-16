"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Button from "@/UI/Button";
import Embers from "@/UI/Embers";
import ParticleLogo from "@/UI/ParticleLogo";
import Photo from "@/UI/Photo";
import { photo } from "@/lib/images";
import { ease } from "@/lib/motion";

const slides = [
  { title: "Answer the call of dusk", text: "Layers in warm, deep shades for the new season.", cta: "Shop clothing", href: "/collections/clothing", image: photo("1441984904996-e0b6ba687e04") },
  { title: "Walk the long way home", text: "Boots and sneakers built for more than one winter.", cta: "Shop footwear", href: "/collections/footwear", image: photo("1479064555552-3ef4979f8908") },
  { title: "Carry what matters", text: "Handbags, slings and satchels for every day.", cta: "Shop bags", href: "/collections/bags", image: photo("1473188588951-666fce8e7c68") },
];

export default function HeroBanner() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const slide = slides[index];

  useEffect(() => {
    if (paused || reduced) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), 7000);
    return () => clearTimeout(t);
  }, [index, paused, reduced]);

  return (
    <section ref={ref} aria-roledescription="carousel" aria-label="Featured collections" className="relative flex min-h-svh items-center overflow-hidden bg-mocha-deep pb-24 pt-24"
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <AnimatePresence initial={false}>
          <motion.div key={index} className="absolute inset-0" initial={{ opacity: 0, scale: 1.14 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ opacity: { duration: 1.4 }, scale: { duration: 8, ease: "linear" } }}>
            <Photo src={slide.image} alt="" sizes="100vw" priority={index === 0} />
          </motion.div>
        </AnimatePresence>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-mocha-deep via-mocha-deep/80 to-mocha/45" />
      <Embers count={60} />

      <div className="wrap relative grid items-center gap-4 lg:grid-cols-[1.2fr_1fr]">
        <motion.div style={{ y: textY }} className="max-lg:order-2">
          <AnimatePresence mode="wait">
            <motion.div key={index} initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.9, ease }}>
              <h1 className="max-w-2xl font-display text-[clamp(3rem,7.5vw,6.8rem)] leading-[1.02] text-gold">{slide.title}</h1>
              <p className="mt-5 max-w-md text-lg">{slide.text}</p>
              <div className="mt-8 flex flex-wrap gap-4 text-gold">
                <Button href={slide.href}>{slide.cta}</Button>
                <Button href="/new-arrivals" variant="line">See new arrivals</Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
        <div className="mx-auto w-full max-w-[30rem] max-lg:order-1 max-lg:max-w-60"><ParticleLogo /></div>
      </div>

      <div className="wrap absolute inset-x-0 bottom-8 flex gap-3">
        {slides.map((s, i) => (
          <button key={s.title} type="button" onClick={() => setIndex(i)} aria-label={`Show slide ${i + 1}: ${s.title}`} aria-current={i === index} className="py-3">
            <span className={`block h-1 rounded-full transition-all duration-700 ${i === index ? "w-14 bg-amber-bright" : "w-7 bg-gold/45"}`} />
          </button>
        ))}
      </div>
    </section>
  );
}
