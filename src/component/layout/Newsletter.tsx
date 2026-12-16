"use client";

import { useState, type FormEvent } from "react";
import Button from "@/UI/Button";

export default function Newsletter() {
  const [done, setDone] = useState(false);
  // Demo only: connect your email service here.
  const submit = (e: FormEvent) => { e.preventDefault(); setDone(true); };
  return (
    <div>
      <h2 className="font-display text-2xl text-gold">Newsletter</h2>
      <p className="mt-4 text-ivory/75">New arrivals and offers, about twice a month.</p>
      {done ? (
        <p role="status" className="mt-4 text-gold">Demo form: your email was not sent or saved.</p>
      ) : (
        <form onSubmit={submit} className="mt-4 grid justify-items-start gap-3">
          <input type="email" required aria-label="Email address" placeholder="Email address" autoComplete="email" className="h-12 w-full rounded-full border border-gold/35 bg-mocha px-5 outline-none focus:border-gold" />
          <Button type="submit">Subscribe</Button>
        </form>
      )}
    </div>
  );
}
