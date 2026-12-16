"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import type { PointerEvent, ReactNode } from "react";

type Props = {
  children: ReactNode;
  href?: string;
  variant?: "amber" | "line";
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
};

const styles = {
  amber: "bg-amber text-ivory hover:bg-amber-deep",
  line: "border border-current hover:bg-gold/15",
};

/** Pill button that leans toward the pointer. */
export default function Button({ children, href, variant = "amber", type = "button", onClick, disabled, className = "" }: Props) {
  const x = useSpring(useMotionValue(0), { stiffness: 150, damping: 14 });
  const y = useSpring(useMotionValue(0), { stiffness: 150, damping: 14 });

  const move = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - box.left - box.width / 2) * 0.18);
    y.set((e.clientY - box.top - box.height / 2) * 0.3);
  };
  const reset = () => { x.set(0); y.set(0); };

  const cls = `inline-flex min-h-12 items-center justify-center rounded-full px-8 text-base font-medium transition-colors duration-500 disabled:opacity-50 ${styles[variant]} ${className}`;

  return (
    <motion.span style={{ x, y }} className="inline-flex" onPointerMove={move} onPointerLeave={reset} whileTap={{ scale: 0.96 }}>
      {href ? (
        <Link href={href} className={cls}>{children}</Link>
      ) : (
        <button type={type} onClick={onClick} disabled={disabled} className={cls}>{children}</button>
      )}
    </motion.span>
  );
}
