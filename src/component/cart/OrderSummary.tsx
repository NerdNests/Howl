"use client";

import { formatPrice } from "@/lib/format";
import { shippingFee, site, type ShippingId } from "@/lib/site";
import { useStore } from "@/lib/store";

export default function OrderSummary({ method = "standard" }: { method?: ShippingId }) {
  const { subtotal } = useStore();
  const shipping = shippingFee(method, subtotal);
  const total = subtotal + shipping;
  const toFree = site.freeShippingFrom - subtotal;
  return (
    <div>
      <p className="mb-3 text-gold">{method === "express" ? "Express delivery is charged on every order." : toFree > 0 ? `Add ${formatPrice(toFree)} more for free delivery.` : "Delivery is free on this order."}</p>
      <div className="mb-5 h-1 overflow-hidden rounded-full bg-gold/20">
        <div className="h-full bg-amber-bright transition-[width] duration-1000" style={{ width: `${Math.min(100, (subtotal / site.freeShippingFrom) * 100)}%` }} />
      </div>
      <dl className="grid grid-cols-[1fr_auto] gap-y-2 tabular-nums">
        <dt>Subtotal</dt><dd className="text-right">{formatPrice(subtotal)}</dd>
        <dt>Delivery</dt><dd className="text-right">{shipping ? formatPrice(shipping) : "Free"}</dd>
        <dt className="font-display text-3xl">Total</dt><dd className="text-right text-2xl font-medium">{formatPrice(total)}</dd>
      </dl>
    </div>
  );
}
