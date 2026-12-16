"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { useState, type FormEvent } from "react";
import EmptyState from "@/component/shared/EmptyState";
import OrderSummary from "@/component/cart/OrderSummary";
import Button from "@/UI/Button";
import Embers from "@/UI/Embers";
import Icon from "@/UI/Icon";
import PageHeading from "@/UI/PageHeading";
import ParticleLogo from "@/UI/ParticleLogo";
import TextField from "@/UI/TextField";
import { formatPrice } from "@/lib/format";
import { ease } from "@/lib/motion";
import { shippingFee, shippingMethods, type ShippingId } from "@/lib/site";
import { useStore } from "@/lib/store";

const steps = ["Delivery", "Shipping", "Payment", "Review"];
const methods = [
  { name: "UPI", note: "Pay from any UPI app" },
  { name: "Card", note: "Debit or credit card" },
  { name: "Cash on delivery", note: "Pay when it arrives" },
];

export default function CheckoutView() {
  const { lines, subtotal, ready, user, placeOrder } = useStore();
  const [ship, setShip] = useState<ShippingId>("standard");
  const shipName = shippingMethods.find((m) => m.id === ship)!.name;
  const lenis = useLenis();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Record<string, string>>({});
  const [pay, setPay] = useState("UPI");
  const [orderId, setOrderId] = useState("");

  const field = (name: string, fallback = "") => ({
    name,
    value: form[name] ?? fallback,
    onChange: (e: { target: { value: string } }) => setForm((f) => ({ ...f, [name]: e.target.value })),
    required: true,
  });
  const value = (name: string, fallback = "") => form[name] ?? fallback;
  const address = [value("address"), value("city"), value("state"), value("pin")].join(", ");
  const toTop = () => (lenis ? lenis.scrollTo(0) : window.scrollTo(0, 0));
  const go = (n: number) => { setStep(n); toTop(); };

  // Demo only: create the order on your server and open your payment gateway here.
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (step < steps.length - 1) return go(step + 1);
    setOrderId(placeOrder({ payment: pay, address, shipping: ship }));
    toTop();
  };

  if (orderId) {
    return (
      <section className="relative grid min-h-svh place-content-center justify-items-center px-5 pb-20 pt-28 text-center">
        <Embers count={80} />
        <div className="relative w-72"><ParticleLogo /></div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 1.2, ease }} className="relative grid justify-items-center gap-5">
          <h1 className="font-display text-6xl text-gold">Order placed</h1>
          <p className="max-w-md">Order {orderId}. This is a demo, so nothing was charged or shipped.</p>
          <Button href="/orders">View my orders</Button>
        </motion.div>
      </section>
    );
  }

  return (
    <section className="wrap min-h-svh pb-28 pt-32">
      <PageHeading title="Checkout" />
      {!ready ? null : !lines.length ? (
        <EmptyState text="There is nothing to check out yet." href="/products" cta="Browse products" />
      ) : (
        <>
          <ol className="mb-10 flex max-w-3xl items-center gap-2 sm:gap-3">
            {steps.map((s, i) => (
              <li key={s} aria-current={i === step ? "step" : undefined} className="flex flex-1 items-center gap-2 last:flex-none sm:gap-3">
                <button type="button" disabled={i >= step} onClick={() => go(i)} className="flex items-center gap-2 disabled:cursor-default">
                  <span className={`grid size-10 place-items-center rounded-full border transition-colors duration-700 ${i <= step ? "border-gold bg-gold text-mocha-deep" : "border-gold/40 text-gold"}`}>{i < step ? <Icon name="check" className="size-5" /> : i + 1}</span>
                  <span className={i === step ? "text-gold" : "max-sm:sr-only"}>{s}</span>
                </button>
                {i < steps.length - 1 && <span className="h-px flex-1 bg-gold/25"><span className={`block h-full bg-amber-bright transition-[width] duration-1000 ${i < step ? "w-full" : "w-0"}`} /></span>}
              </li>
            ))}
          </ol>
          <div className="grid items-start gap-12 lg:grid-cols-[1.6fr_1fr]">
            <form onSubmit={submit} className="min-w-0 overflow-x-clip">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={step} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }} transition={{ duration: 0.5, ease }} className="p-1">
                  {step === 0 && (
                    <div className="grid gap-5 sm:grid-cols-2">
                      <TextField label="Full name" autoComplete="name" {...field("name", user?.name)} />
                      <TextField label="Email" type="email" autoComplete="email" {...field("email", user?.email)} />
                      <TextField label="Mobile number" type="tel" autoComplete="tel" pattern="[0-9+ \-]{10,15}" title="10 to 15 digits" {...field("phone", user?.phone)} />
                      <TextField label="PIN code" inputMode="numeric" autoComplete="postal-code" pattern="[0-9]{6}" title="6 digits" {...field("pin")} />
                      <TextField label="Address" autoComplete="street-address" className="sm:col-span-2" {...field("address")} />
                      <TextField label="City" autoComplete="address-level2" {...field("city")} />
                      <TextField label="State" autoComplete="address-level1" {...field("state")} />
                    </div>
                  )}
                  {step === 1 && (
                    <fieldset className="grid gap-3">
                      <legend className="mb-4 font-display text-3xl text-gold">Choose your shipping</legend>
                      {shippingMethods.map((m) => (
                        <label key={m.id} className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-5 has-focus-visible:outline-2 ${ship === m.id ? "border-gold bg-mocha-soft" : "border-gold/30"}`}>
                          <input type="radio" name="ship" checked={ship === m.id} onChange={() => setShip(m.id)} className="size-5 accent-amber" />
                          <span className="flex-1"><span className="block text-lg">{m.name}</span><span className="text-ivory/65">{m.eta}</span></span>
                          <span className="tabular-nums">{shippingFee(m.id, subtotal) ? formatPrice(shippingFee(m.id, subtotal)) : "Free"}</span>
                        </label>
                      ))}
                    </fieldset>
                  )}
                  {step === 2 && (
                    <fieldset className="grid gap-3">
                      <legend className="mb-4 font-display text-3xl text-gold">How would you like to pay?</legend>
                      {methods.map((m) => (
                        <label key={m.name} className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-5 has-focus-visible:outline-2 ${pay === m.name ? "border-gold bg-mocha-soft" : "border-gold/30"}`}>
                          <input type="radio" name="pay" checked={pay === m.name} onChange={() => setPay(m.name)} className="size-5 accent-amber" />
                          <span><span className="block text-lg">{m.name}</span><span className="text-ivory/65">{m.note}</span></span>
                        </label>
                      ))}
                      <p className="text-ivory/65">No payment details are collected in this demo.</p>
                    </fieldset>
                  )}
                  {step === 3 && (
                    <div className="grid gap-6">
                      <div className="rounded-2xl border border-gold/30 p-5">
                        <div className="flex justify-between gap-3"><h2 className="font-display text-2xl text-gold">Deliver to</h2><button type="button" onClick={() => go(0)} className="underline underline-offset-4">Edit address</button></div>
                        <p className="mt-2">{value("name", user?.name)}<br />{address}<br />{value("phone", user?.phone)}</p>
                      </div>
                      <div className="rounded-2xl border border-gold/30 p-5">
                        <div className="flex justify-between gap-3"><h2 className="font-display text-2xl text-gold">Shipping</h2><button type="button" onClick={() => go(1)} className="underline underline-offset-4">Change shipping</button></div>
                        <p className="mt-2">{shipName}</p>
                      </div>
                      <div className="rounded-2xl border border-gold/30 p-5">
                        <div className="flex justify-between gap-3"><h2 className="font-display text-2xl text-gold">Payment</h2><button type="button" onClick={() => go(2)} className="underline underline-offset-4">Change payment</button></div>
                        <p className="mt-2">{pay}</p>
                      </div>
                      <ul>
                        {lines.map((l) => <li key={l.slug + l.size} className="flex justify-between gap-4 border-b border-gold/20 py-3"><span>{l.product.name}{l.size && `, ${l.size}`} × {l.qty}</span><span className="tabular-nums">{formatPrice(l.product.price * l.qty)}</span></li>)}
                      </ul>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
              <div className="mt-8 flex flex-wrap gap-4 text-gold">
                <Button type="submit">{["Continue to shipping", "Continue to payment", "Review order", "Place order"][step]}</Button>
                {step > 0 && <Button variant="line" onClick={() => go(step - 1)}>Back</Button>}
              </div>
            </form>
            <aside className="rounded-3xl bg-mocha-deep p-7 lg:sticky lg:top-28"><OrderSummary method={ship} /></aside>
          </div>
        </>
      )}
    </section>
  );
}
