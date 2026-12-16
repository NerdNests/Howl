"use client";

import { useState, type FormEvent } from "react";
import Button from "@/UI/Button";
import Embers from "@/UI/Embers";
import PageHeading from "@/UI/PageHeading";
import ParticleLogo from "@/UI/ParticleLogo";
import TextField, { TextArea } from "@/UI/TextField";
import { site } from "@/lib/site";

export default function ContactView() {
  const [done, setDone] = useState(false);
  // Demo only: send this to your server or a form service.
  const submit = (e: FormEvent) => { e.preventDefault(); setDone(true); };
  return (
    <section className="relative min-h-svh pb-28 pt-32">
      <Embers count={40} />
      <div className="wrap relative grid items-start gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <PageHeading title="Contact us" intro="Questions about sizing, an order or a return? Write to us." />
          <a href={`mailto:${site.email}`} className="text-xl text-gold underline underline-offset-4">{site.email}</a>
          <div className="mx-auto mt-6 max-w-80 max-lg:hidden"><ParticleLogo /></div>
        </div>
        {done ? (
          <p role="status" className="rounded-3xl bg-mocha-deep p-8 text-lg">This is a demo form, so your message was not sent. Email {site.email} instead.</p>
        ) : (
          <form onSubmit={submit} className="grid gap-5 rounded-3xl bg-mocha-deep p-7 sm:grid-cols-2">
            <TextField label="Name" name="name" autoComplete="name" required />
            <TextField label="Email" name="email" type="email" autoComplete="email" required />
            <TextField label="Subject" name="subject" className="sm:col-span-2" required />
            <TextArea label="Message" name="message" className="sm:col-span-2" required />
            <div><Button type="submit">Send message</Button></div>
          </form>
        )}
      </div>
    </section>
  );
}
