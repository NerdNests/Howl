"use client";

import Link from "next/link";
import { AnimatePresence, motion, useAnimate, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import SearchOverlay from "./SearchOverlay";
import { LANDED, type FlyTarget } from "@/UI/FlyProvider";
import Icon from "@/UI/Icon";
import LogoMark from "@/UI/LogoMark";
import { ease } from "@/lib/motion";
import { collectionLinks, site } from "@/lib/site";
import { useStore } from "@/lib/store";

const before = [{ href: "/", label: "Home" }, { href: "/about", label: "About us" }];
const after = [{ href: "/new-arrivals", label: "New arrivals" }, { href: "/best-sellers", label: "Best sellers" }];

function Badge({ n }: { n: number }) {
  if (!n) return null;
  return <motion.span key={n} initial={{ scale: 0.4 }} animate={{ scale: 1 }} className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-amber px-1 text-xs text-ivory">{n}</motion.span>;
}

/** Icon that pops when a thrown product lands on it. */
function FlyIcon({ target, name }: { target: FlyTarget; name: "cart" | "heart" }) {
  const [scope, animate] = useAnimate<HTMLSpanElement>();
  useEffect(() => {
    const pop = (e: Event) => {
      if ((e as CustomEvent).detail === target) animate(scope.current, { scale: [1, 1.6, 0.85, 1], rotate: [0, -14, 10, 0] }, { duration: 0.6 });
    };
    window.addEventListener(LANDED, pop);
    return () => window.removeEventListener(LANDED, pop);
  }, [target, animate, scope]);
  return <span ref={scope} data-fly={target} className="grid place-items-center"><Icon name={name} /></span>;
}

export default function Header() {
  const { count, wishlist, setOpen } = useStore();
  const pathname = usePathname();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });
  const [solid, setSolid] = useState(false);
  const [drop, setDrop] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 24));

  useEffect(() => { setDrop(false); setMenu(false); setSearch(false); }, [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setDrop(false); setMenu(false); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const link = (item: { href: string; label: string }) => (
    <Link key={item.href} href={item.href} className="relative whitespace-nowrap py-2">
      {item.label}
      {pathname === item.href && <motion.span layoutId="nav-line" className="absolute inset-x-0 bottom-0 h-px bg-gold" />}
    </Link>
  );
  const iconBtn = "relative grid size-11 place-items-center rounded-full transition-colors hover:bg-gold/15";

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-40 text-gold transition-colors duration-700 ${solid || menu ? "bg-mocha-deep/95 backdrop-blur-md" : "bg-gradient-to-b from-mocha-deep/85 to-transparent"}`}>
        <div className="wrap grid h-20 grid-cols-[1fr_auto] items-center gap-4 xl:grid-cols-[1fr_auto_1fr]">
          <Link href="/" className="flex items-center gap-2 justify-self-start" aria-label={`${site.name} home`}>
            <LogoMark className="size-12" />
            <span className="font-display text-3xl max-sm:hidden">{site.name}</span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-8 xl:flex">
            {before.map(link)}
            <div className="relative" onPointerEnter={(e) => e.pointerType === "mouse" && setDrop(true)} onPointerLeave={(e) => e.pointerType === "mouse" && setDrop(false)}
              onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setDrop(false); }}>
              <button type="button" aria-expanded={drop} onClick={(e) => setDrop((d) => ((e.nativeEvent as PointerEvent).pointerType === "mouse" ? true : !d))} className="flex items-center gap-1 py-2">
                Collections <Icon name="chevron" className={`size-4 transition-transform duration-500 ${drop ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {drop && (
                  <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 14 }} transition={{ duration: 0.45, ease }} className="absolute left-1/2 top-full w-60 -translate-x-1/2 pt-3">
                    <ul className="rounded-2xl border border-gold/25 bg-mocha-deep p-2 shadow-2xl">
                      {collectionLinks.map((c) => (
                        <li key={c.href}><Link href={c.href} onClick={() => setDrop(false)} className="block rounded-xl px-4 py-2.5 hover:bg-gold hover:text-mocha-deep">{c.label}</Link></li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {after.map(link)}
          </nav>

          <div className="flex items-center justify-self-end">
            <button type="button" className={iconBtn} aria-label="Search" onClick={() => setSearch(true)}><Icon name="search" /></button>
            <Link href="/wishlist" className={iconBtn} aria-label={`Wishlist, ${wishlist.length} items`}><FlyIcon target="wishlist" name="heart" /><Badge n={wishlist.length} /></Link>
            <button type="button" className={iconBtn} aria-label={`Cart, ${count} items`} onClick={() => setOpen(true)}><FlyIcon target="cart" name="cart" /><Badge n={count} /></button>
            <Link href="/profile" className={iconBtn} aria-label="Profile"><Icon name="user" /></Link>
            <button type="button" className={`${iconBtn} xl:hidden`} aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}><Icon name={menu ? "close" : "menu"} /></button>
          </div>
        </div>

        <AnimatePresence>
          {menu && (
            <motion.nav aria-label="Mobile" data-lenis-prevent initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.6, ease }} className="overflow-hidden xl:hidden">
              <ul className="wrap max-h-[calc(100svh-5rem)] overflow-y-auto pb-8 text-lg">
                {[...before, ...after].map((i) => <li key={i.href}><Link href={i.href} onClick={() => setMenu(false)} className="block py-2.5">{i.label}</Link></li>)}
                <li className="mt-3 border-t border-gold/25 pt-4 font-display text-3xl">Collections</li>
                {collectionLinks.map((i) => <li key={i.href}><Link href={i.href} onClick={() => setMenu(false)} className="block py-2 text-ivory/85">{i.label}</Link></li>)}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
        <motion.div className="h-px origin-left bg-amber" style={{ scaleX: progress }} />
      </header>
      <SearchOverlay open={search} onClose={() => setSearch(false)} />
    </>
  );
}
