"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import Button from "@/UI/Button";
import Embers from "@/UI/Embers";
import LogoMark from "@/UI/LogoMark";
import TextField from "@/UI/TextField";
import { site } from "@/lib/site";
import { useStore } from "@/lib/store";

const slide = { duration: 0.9, ease: [0.76, 0, 0.24, 1] as const };
// The outgoing message leaves before the next one arrives, so they never overlap.
const swap = (entering: boolean) => ({ ...slide, opacity: { duration: 0.3, delay: entering ? 0.55 : 0 } });

function Panel({ active, children, className = "" }: { active: boolean; children: ReactNode; className?: string }) {
  return (
    <motion.div inert={!active} data-lenis-prevent animate={{ opacity: active ? 1 : 0 }} transition={slide} className={`flex min-h-0 flex-col overflow-y-auto px-6 py-4 lg:px-10 ${className}`}>
      <div className="my-auto">{children}</div>
    </motion.div>
  );
}

/**
 * Login is shown first. "Register" slides the brand panel to the right and reveals the register form;
 * "Log in" slides it back to the left. The page fits one screen.
 */
export default function AuthView() {
  const register = usePathname() === "/register";
  const router = useRouter();
  const { signIn } = useStore();
  const [error, setError] = useState("");

  // Changes the URL without remounting, so the animation can play.
  const show = (path: "/login" | "/register") => { setError(""); window.history.pushState(null, "", path); };

  // Demo only: no server check. Connect your auth provider here.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email"));
    if (data.has("confirm") && data.get("confirm") !== data.get("password")) return setError("The two passwords do not match.");
    signIn({ email, name: String(data.get("name") ?? email.split("@")[0]) });
    router.push("/profile");
  };

  const heading = "mb-3 font-display text-4xl text-gold short:mb-2 short:text-2xl";
  const demo = <p className="mt-3 text-center text-xs text-ivory/55 short:mt-1">Demo sign-in. Do not use a real password.</p>;

  const loginForm = (
    <form onSubmit={submit} className="grid gap-3 short:gap-2">
      <h1 className={heading}>Log in</h1>
      <TextField compact label="Email" name="email" type="email" autoComplete="email" required />
      <TextField compact label="Password" name="password" type="password" autoComplete="current-password" minLength={8} required />
      <Button type="submit" className="mt-1 w-full">Log in</Button>
    </form>
  );
  const registerForm = (
    <form onSubmit={submit} className="grid gap-2.5 short:grid-cols-2 short:gap-2">
      <h1 className={`${heading} short:col-span-2`}>Create account</h1>
      <TextField compact label="Full name" name="name" autoComplete="name" required />
      <TextField compact label="Email" name="email" type="email" autoComplete="email" required />
      <TextField compact label="Password" name="password" type="password" autoComplete="new-password" minLength={8} required />
      <TextField compact label="Confirm password" name="confirm" type="password" autoComplete="new-password" minLength={8} required />
      {error && <p role="alert" className="text-sm text-amber-bright short:col-span-2">{error}</p>}
      <Button type="submit" className="mt-1 w-full short:col-span-2">Register</Button>
    </form>
  );

  const brand = (title: string, text: string, cta: string, to: "/login" | "/register") => (
    <div className="grid justify-items-center gap-3 px-8 text-center">
      <LogoMark className="size-24 short:size-14" />
      <h2 className="font-display text-4xl short:text-2xl">{title}</h2>
      <p className="max-w-xs">{text}</p>
      <Button variant="line" onClick={() => show(to)}>{cta}</Button>
    </div>
  );

  const swapLink = "mt-3 block w-full text-center underline underline-offset-4";

  return (
    <section className="relative flex h-svh flex-col items-center justify-center gap-2 overflow-hidden px-3 py-2">
      <Embers count={40} />
      <Link href="/" className="relative flex shrink-0 items-center gap-2 text-gold" aria-label={`Back to ${site.name} home`}>
        <LogoMark className="size-10 short:size-8" />
        <span className="font-display text-3xl short:text-2xl">{site.name}</span>
      </Link>

      <div className="relative min-h-0 w-full max-w-4xl flex-1 overflow-hidden rounded-[1.75rem] border border-gold/25 bg-mocha-deep shadow-2xl md:max-h-[35rem] max-md:max-h-[36rem]">
        {/* Wide screens: the brand panel slides across the two forms. */}
        <div className="relative hidden h-full grid-cols-2 grid-rows-1 md:grid">
          <Panel active={register} className="col-start-1 row-start-1">{registerForm}{demo}</Panel>
          <Panel active={!register} className="col-start-2 row-start-1">{loginForm}{demo}</Panel>
          <motion.div className="absolute inset-y-0 left-0 w-1/2 overflow-hidden bg-gold-soft text-mocha-deep" initial={false} animate={{ x: register ? "100%" : "0%" }} transition={slide}>
            <motion.div inert={register} className="absolute inset-0 grid place-content-center" animate={{ x: register ? 80 : 0, opacity: register ? 0 : 1 }} transition={swap(!register)}>
              {brand("New here?", "Create an account to save favourites and follow your orders.", "Register", "/register")}
            </motion.div>
            <motion.div inert={!register} className="absolute inset-0 grid place-content-center" initial={false} animate={{ x: register ? 0 : -80, opacity: register ? 1 : 0 }} transition={swap(register)}>
              {brand("Welcome back", "Log in to pick up where you left off.", "Log in", "/login")}
            </motion.div>
          </motion.div>
        </div>

        {/* Phones: the two forms slide side by side. */}
        <motion.div className="flex h-full w-[200%] md:hidden" initial={false} animate={{ x: register ? "0%" : "-50%" }} transition={slide}>
          <Panel active={register} className="h-full w-1/2">
            {registerForm}
            <button type="button" onClick={() => show("/login")} className={swapLink}>Already have an account? Log in</button>
            {demo}
          </Panel>
          <Panel active={!register} className="h-full w-1/2">
            {loginForm}
            <button type="button" onClick={() => show("/register")} className={swapLink}>New here? Register</button>
            {demo}
          </Panel>
        </motion.div>
      </div>
      <Link href="/products" className="relative shrink-0 text-sm underline underline-offset-4">Continue shopping as a guest</Link>
    </section>
  );
}
