"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import CartLines from "./CartLines";
import OrderSummary from "./OrderSummary";
import Button from "@/UI/Button";
import LogoMark from "@/UI/LogoMark";
import { ease } from "@/lib/motion";
import { useStore } from "@/lib/store";

export default function CartDrawer() {
  const { open, setOpen, lines } = useStore();
  const lenis = useLenis();
  const pathname = usePathname();
  const panel = useRef<HTMLElement>(null);
  const close = () => setOpen(false);

  useEffect(() => { setOpen(false); }, [pathname, setOpen]);

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const previous = document.activeElement as HTMLElement | null;
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab" || !panel.current) return;
      const items = panel.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === panel.current)) { e.preventDefault(); last?.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); lenis?.start(); previous?.focus(); };
  }, [open, lenis, setOpen]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50">
          <motion.div className="absolute inset-0 bg-black/55" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
          <motion.aside ref={panel} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Your cart" className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-mocha shadow-2xl outline-none" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.8, ease }}>
            <div className="flex items-center justify-between border-b border-gold/25 p-6">
              <h2 className="font-display text-4xl text-gold">Your cart</h2>
              <button type="button" onClick={close} className="underline underline-offset-4">Close</button>
            </div>
            {lines.length === 0 ? (
              <div className="grid flex-1 place-content-center justify-items-center gap-5 p-8 text-center">
                <LogoMark className="size-28 text-gold" />
                <p>Your cart is empty. Add something you like.</p>
                <span onClick={close}><Button href="/products">Browse products</Button></span>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6" data-lenis-prevent><CartLines onNavigate={close} /></div>
                <div className="grid gap-4 border-t border-gold/25 p-6">
                  <OrderSummary />
                  <span onClick={close} className="grid"><Button href="/checkout" className="w-full">Checkout</Button></span>
                  <span onClick={close} className="grid text-gold"><Button href="/cart" variant="line" className="w-full">View cart</Button></span>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
