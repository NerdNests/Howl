"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Photo from "@/UI/Photo";
import { collections } from "@/lib/products";

/** Vertical scroll drives the collection cards sideways. */
export default function CollectionRail() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -distance]);

  useEffect(() => {
    const el = track.current!;
    const measure = () => setDistance(Math.max(0, el.scrollWidth - el.clientWidth));
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    measure();
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={section} className="relative h-[220vh] bg-gold-soft text-mocha-deep">
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden pt-20">
        <h2 className="wrap mb-6 font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-none">Shop by collection</h2>
        <motion.div ref={track} style={{ x }} className="flex gap-6 px-[max(1.25rem,calc((100vw-80rem)/2+1.25rem))]">
          {collections.map((c) => (
            <Link key={c.slug} href={`/collections/${c.slug}`} className="group relative h-[min(62svh,34rem)] w-[min(76vw,26rem)] shrink-0 overflow-hidden rounded-t-[13rem] rounded-b-3xl bg-mocha text-ivory">
              <Photo src={c.image} alt="" sizes="(min-width: 640px) 26rem, 76vw" className="transition-transform duration-[1600ms] group-hover:scale-110" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-mocha-deep via-mocha-deep/85 to-transparent p-6 pt-20">
                <span className="block font-display text-4xl text-gold">{c.name}</span>
                {c.line}
              </span>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
