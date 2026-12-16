import Link from "next/link";
import PageHeading from "@/UI/PageHeading";
import Photo from "@/UI/Photo";
import Reveal from "@/UI/Reveal";
import { posts } from "@/lib/content";

export default function BlogList() {
  return (
    <section className="wrap min-h-svh pb-28 pt-32">
      <PageHeading title="Blog" intro="Notes on dressing, care and keeping things longer." />
      <div className="grid gap-10 md:grid-cols-3">
        {posts.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.12}>
            <Link href={`/blog/${p.slug}`} className="group block">
              <span className="relative block h-72 overflow-hidden rounded-3xl bg-mocha-soft"><Photo src={p.image} alt="" sizes="(min-width: 768px) 33vw, 100vw" className="transition-transform duration-[1400ms] group-hover:scale-110" /></span>
              <span className="mt-4 block text-ivory/60">{p.date}</span>
              <h2 className="font-display text-3xl text-gold">{p.title}</h2>
              <p className="mt-2 text-ivory/80">{p.excerpt}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
