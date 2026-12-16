"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";

function ResetOnNavigate() {
  const lenis = useLenis();
  const pathname = usePathname();
  useEffect(() => {
    if (!window.location.hash) lenis?.scrollTo(0, { immediate: true, force: true });
  }, [pathname, lenis]);
  return null;
}

/** Smooth scrolling. Raise `lerp` to catch up faster, `wheelMultiplier` to travel further per tick. */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <ReactLenis
      root
      options={{ lerp: reduced ? 1 : 0.1, wheelMultiplier: 1.1, smoothWheel: !reduced, anchors: true }}
    >
      <ResetOnNavigate />
      {children}
    </ReactLenis>
  );
}
