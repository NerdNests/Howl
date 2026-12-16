import Link from "next/link";
import Photo from "@/UI/Photo";
import PageHeading from "@/UI/PageHeading";
import Reveal from "@/UI/Reveal";
import { collections, inCollection } from "@/lib/products";

export default function CollectionsView() {
  return (
    <section className="wrap pb-28 pt-32">
      <PageHeading title="All collections" intro="Five ways into the store." />
      <div className="grid gap-6 md:grid-cols-6">
        {collections.map((c, i) => (
          <Reveal key={c.slug} className={i < 2 ? "md:col-span-3" : "md:col-span-2"}>
            <Link href={`/collections/${c.slug}`} className="group relative block h-96 overflow-hidden rounded-3xl bg-mocha-soft">
              <Photo src={c.image} alt="" sizes="(min-width: 768px) 50vw, 100vw" className="transition-transform duration-[1600ms] group-hover:scale-110" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-mocha-deep to-transparent p-6 pt-24">
                <span className="block font-display text-4xl text-gold">{c.name}</span>
                {inCollection(c.slug).length} products
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
