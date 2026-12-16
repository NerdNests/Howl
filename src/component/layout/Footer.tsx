import Link from "next/link";
import Newsletter from "./Newsletter";
import LogoMark from "@/UI/LogoMark";
import { policies } from "@/lib/content";
import { quickLinks, site } from "@/lib/site";

export default function Footer() {
  const list = "mt-4 grid gap-2.5 text-ivory/75";
  return (
    <footer className="border-t border-gold/25 bg-mocha-deep pb-8 pt-16">
      <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
        <div className="text-gold">
          <LogoMark className="size-20" />
          <p className="font-display text-4xl">{site.name}</p>
          <p className="mt-3 max-w-xs text-ivory/75">Clothing, footwear, bags and accessories chosen to be worn often and kept for years.</p>
        </div>
        <nav aria-label="Quick links">
          <h2 className="font-display text-2xl text-gold">Quick links</h2>
          <ul className={list}>{quickLinks.map((l) => <li key={l.href}><Link href={l.href} className="hover:text-gold">{l.label}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Policies">
          <h2 className="font-display text-2xl text-gold">Policies</h2>
          <ul className={list}>{policies.map((p) => <li key={p.slug}><Link href={`/policies/${p.slug}`} className="hover:text-gold">{p.title}</Link></li>)}</ul>
        </nav>
        <Newsletter />
      </div>
      <p className="wrap mt-14 text-sm text-ivory/55">© 2026 {site.name}. Demo store: no orders are placed or charged.</p>
    </footer>
  );
}
