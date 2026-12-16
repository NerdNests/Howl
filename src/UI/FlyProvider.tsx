"use client";

import { motion } from "framer-motion";
import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import LogoMark from "./LogoMark";
import imageLoader from "@/lib/imageLoader";

export type FlyTarget = "cart" | "wishlist";
type Point = { x: number; y: number };
type Flight = { id: number; src: string; from: Point; to: Point; target: FlyTarget };
type Fly = (from: Element | null, src: string, target: FlyTarget) => void;

export const LANDED = "fly:landed";
const SIZE = 88;
const FlyContext = createContext<Fly>(() => {});
export const useFly = () => useContext(FlyContext);

const corner = (el: Element): Point => {
  const b = el.getBoundingClientRect();
  return { x: b.left + b.width / 2 - SIZE / 2, y: b.top + b.height / 2 - SIZE / 2 };
};

/** Throws a thumbnail in an arc from a product to the header icon marked data-fly. */
export default function FlyProvider({ children }: { children: ReactNode }) {
  const [flights, setFlights] = useState<Flight[]>([]);
  const nextId = useRef(0);

  const fly = useCallback<Fly>((from, src, target) => {
    const icon = document.querySelector(`[data-fly="${target}"]`);
    if (!from || !icon || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = nextId.current++;
    setFlights((f) => [...f, { id, src, target, from: corner(from), to: corner(icon) }]);
  }, []);

  const land = (flight: Flight) => {
    setFlights((f) => f.filter((x) => x.id !== flight.id));
    window.dispatchEvent(new CustomEvent(LANDED, { detail: flight.target }));
  };

  return (
    <FlyContext.Provider value={fly}>
      {children}
      {flights.map((f) => (
        <motion.div
          key={f.id}
          aria-hidden
          data-flight={f.target}
          className="pointer-events-none fixed left-0 top-0 z-[60] grid place-items-center overflow-hidden rounded-full border-2 border-gold bg-mocha-soft text-gold shadow-2xl"
          style={{ width: SIZE, height: SIZE }}
          initial={{ x: f.from.x, y: f.from.y, scale: 1, rotate: 0 }}
          animate={{ x: f.to.x, y: [f.from.y, Math.max(0, Math.min(f.from.y, f.to.y) - 120), f.to.y], scale: [1, 1.1, 0.25], rotate: 220 }}
          transition={{ duration: 0.95, x: { duration: 0.95, ease: [0.45, 0, 0.8, 0.6] }, y: { duration: 0.95, times: [0, 0.4, 1], ease: ["easeOut", "easeIn"] } }}
          onAnimationComplete={() => land(f)}
        >
          <LogoMark className="size-12" />
          <span className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url("${imageLoader({ src: f.src, width: 200 })}")` }} />
        </motion.div>
      ))}
    </FlyContext.Provider>
  );
}
