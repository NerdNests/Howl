import Link from "next/link";
import PageHeading from "@/UI/PageHeading";
import Reveal from "@/UI/Reveal";
import { policies } from "@/lib/content";

export default function PolicyView({ slug }: { slug?: string }) {
  const policy = policies.find((p) => p.slug === slug) ?? policies[0];
  return (
    <section className="wrap min-h-svh pb-28 pt-32">
      <PageHeading title={policy.title} intro="Sample wording. Replace it with your own reviewed policy before selling." />
      <div className="grid items-start gap-12 lg:grid-cols-[16rem_1fr]">
        <nav aria-label="All policies" className="flex flex-wrap gap-2 lg:sticky lg:top-28 lg:flex-col">
          {policies.map((p) => <Link key={p.slug} href={`/policies/${p.slug}`} aria-current={p.slug === policy.slug ? "page" : undefined} className={`rounded-full px-5 py-2.5 ${p.slug === policy.slug ? "bg-gold text-mocha-deep" : "text-gold hover:bg-gold/10"}`}>{p.title}</Link>)}
        </nav>
        <div className="grid max-w-2xl gap-8">
          {policy.sections.map(([h, t]) => <Reveal key={h}><h2 className="font-display text-3xl text-gold">{h}</h2><p className="mt-2 text-lg">{t}</p></Reveal>)}
        </div>
      </div>
    </section>
  );
}
