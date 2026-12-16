"use client";

import { MotionConfig } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import CartDrawer from "@/component/cart/CartDrawer";
import Footer from "./Footer";
import Header from "./Header";
import FlyProvider from "@/UI/FlyProvider";
import SmoothScroll from "@/UI/SmoothScroll";
import { StoreProvider } from "@/lib/store";

export default function Providers({ children }: { children: ReactNode }) {
  // Login and register are full-screen: no header or footer.
  const bare = ["/login", "/register"].includes(usePathname());
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <StoreProvider>
          <FlyProvider>
            {!bare && <Header />}
            <main>{children}</main>
            {!bare && <Footer />}
            <CartDrawer />
          </FlyProvider>
        </StoreProvider>
      </SmoothScroll>
    </MotionConfig>
  );
}
