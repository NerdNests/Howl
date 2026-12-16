"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import EmptyState from "@/component/shared/EmptyState";
import Button from "@/UI/Button";
import PageHeading from "@/UI/PageHeading";
import TextField from "@/UI/TextField";
import { useStore } from "@/lib/store";

export default function ProfileView() {
  const { user, ready, orders, wishlist, signIn, signOut } = useStore();
  const [saved, setSaved] = useState(false);

  const save = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    signIn({ name: String(data.get("name")), email: String(data.get("email")), phone: String(data.get("phone")) });
    setSaved(true);
  };
  const tile = "block rounded-2xl border border-gold/30 p-6 hover:bg-mocha-soft";

  return (
    <section className="wrap min-h-svh pb-28 pt-32">
      <PageHeading title={user ? `Hello, ${user.name}` : "Your profile"} />
      {!ready ? null : !user ? (
        <EmptyState text="Log in to see your details and orders." href="/login" cta="Log in or register" />
      ) : (
        <div className="grid items-start gap-10 lg:grid-cols-[1.4fr_1fr]">
          <form key={user.email} onSubmit={save} onChange={() => setSaved(false)} className="grid gap-5 rounded-3xl bg-mocha-deep p-7">
            <TextField label="Full name" name="name" defaultValue={user.name} required />
            <TextField label="Email" name="email" type="email" defaultValue={user.email} required />
            <TextField label="Mobile number" name="phone" type="tel" defaultValue={user.phone} />
            <div className="flex flex-wrap items-center gap-4">
              <Button type="submit">Save changes</Button>
              {saved && <span role="status" className="text-gold">Changes saved</span>}
            </div>
          </form>
          <div className="grid gap-4">
            <Link href="/orders" className={tile}><span className="block font-display text-3xl text-gold">My orders</span>{orders.length} placed</Link>
            <Link href="/wishlist" className={tile}><span className="block font-display text-3xl text-gold">Wishlist</span>{wishlist.length} saved</Link>
            <button type="button" onClick={signOut} className="justify-self-start underline underline-offset-4">Log out</button>
          </div>
        </div>
      )}
    </section>
  );
}
