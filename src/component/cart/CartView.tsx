"use client";

import CartLines from "./CartLines";
import EmptyState from "@/component/shared/EmptyState";
import OrderSummary from "./OrderSummary";
import Button from "@/UI/Button";
import PageHeading from "@/UI/PageHeading";
import { useStore } from "@/lib/store";

export default function CartView() {
  const { lines, ready } = useStore();
  return (
    <section className="wrap min-h-svh pb-28 pt-32">
      <PageHeading title="Your cart" />
      {!ready ? null : lines.length === 0 ? (
        <EmptyState text="Your cart is empty. Add a piece and it will wait here." href="/products" cta="Browse products" />
      ) : (
        <div className="grid items-start gap-12 lg:grid-cols-[1.6fr_1fr]">
          <CartLines />
          <aside className="grid gap-6 rounded-3xl bg-mocha-deep p-7 lg:sticky lg:top-28">
            <OrderSummary />
            <Button href="/checkout" className="w-full">Checkout</Button>
          </aside>
        </div>
      )}
    </section>
  );
}
