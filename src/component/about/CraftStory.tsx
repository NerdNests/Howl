"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import LogoMark from "@/UI/LogoMark";
import Reveal from "@/UI/Reveal";
import ScrollWords from "@/UI/ScrollWords";

const steps = [
  { title: "Source", text: "We pick fabric and leather for how they wear, not only how they look." },
  { title: "Shape", text: "Small runs let us catch faults early and fix the fit." },
  { title: "Finish", text: "Stitching and hardware are checked before anything is packed." },
];

export default function CraftStory() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.6"] });
  const line = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });
  const rotate = useTransform(scrollYProgress, [0, 1], [-8, 8]);

  return (
    <section id="craft" className="relative scroll-mt-10 overflow-hidden py-32 lg:py-48">
      <motion.div style={{ rotate }} className="pointer-events-none absolute -right-40 top-20 text-gold/[0.07]">
        <LogoMark className="size-[44rem]" />
      </motion.div>
      <div className="wrap relative">
        <ScrollWords
          text="A wolf does not hurry its howl. We give every piece the same patience, from the first cut to the last stitch."
          className="max-w-4xl font-display text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.15] text-gold"
        />
        <div ref={ref} className="relative mt-28 grid gap-16 pl-10">
          <span className="absolute inset-y-0 left-0 w-px bg-gold/20" />
          <motion.span className="absolute inset-y-0 left-0 w-px origin-top bg-amber-bright" style={{ scaleY: line }} />
          {steps.map((step) => (
            <Reveal key={step.title} className="max-w-xl">
              <h3 className="font-display text-4xl text-gold">{step.title}</h3>
              <p className="mt-2 text-lg text-ivory/85">{step.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
