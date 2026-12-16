import type { ReactNode } from "react";
import PageTransition from "@/component/layout/PageTransition";

export default function Template({ children }: { children: ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
