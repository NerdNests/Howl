"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

// Opacity only: a transform here would break sticky sections.
export default function PageTransition({ children }: { children: ReactNode }) {
  return <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9 }}>{children}</motion.div>;
}
