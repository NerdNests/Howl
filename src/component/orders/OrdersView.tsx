"use client";

import EmptyState from "@/component/shared/EmptyState";
import PageHeading from "@/UI/PageHeading";
import Photo from "@/UI/Photo";
import Reveal from "@/UI/Reveal";
import { formatPrice } from "@/lib/format";
import { useStore } from "@/lib/store";

const stages = ["Placed", "Packed", "Shipped", "Delivered"];

export default function OrdersView() {
  const { orders, ready } = useStore();
  return (
    <section className="wrap min-h-svh pb-28 pt-32">
      <PageHeading title="My orders" />
      {!ready ? null : !orders.length ? (
        <EmptyState text="You have not placed an order yet." href="/products" cta="Browse products" />
      ) : (
        <div className="grid gap-8">
          {orders.map((o) => (
            <Reveal key={o.id}>
              <article className="rounded-3xl bg-mocha-deep p-6 sm:p-8">
                <div className="flex flex-wrap justify-between gap-3">
                  <div>
                    <h2 className="font-display text-3xl text-gold">Order {o.id}</h2>
                    <p>{new Date(o.date).toLocaleDateString("en-IN", { dateStyle: "long" })}, paid by {o.payment}</p>
                  </div>
                  <p className="text-2xl tabular-nums">{formatPrice(o.total)}</p>
                </div>
                {/* Demo status. Drive this from your fulfilment system. */}
                <ol className="my-6 grid grid-cols-4 gap-2 text-sm">
                  {stages.map((s, i) => <li key={s} className={`border-t-4 pt-2 ${i === 0 ? "border-amber-bright" : "border-gold/20 text-ivory/50"}`}>{s}</li>)}
                </ol>
                <ul className="flex flex-wrap gap-4">
                  {o.lines.map((l) => (
                    <li key={l.slug + l.size} className="flex items-center gap-3">
                      <span className="relative h-20 w-16 overflow-hidden rounded-xl"><Photo src={l.image} alt="" sizes="64px" /></span>
                      <span>{l.name}<br /><span className="text-ivory/65">{l.size && `${l.size}, `}quantity {l.qty}</span></span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-ivory/65">Delivering to {o.address}</p>
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
