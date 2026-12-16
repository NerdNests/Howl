import Link from "next/link";
import PageHeading from "@/UI/PageHeading";
import Photo from "@/UI/Photo";
import Reveal from "@/UI/Reveal";
import type { posts } from "@/lib/content";

export default function BlogPost({ post }: { post: (typeof posts)[number] }) {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-28 pt-32">
      <PageHeading title={post.title} intro={post.date} />
      <div className="relative h-[50svh] overflow-hidden rounded-3xl bg-mocha-soft"><Photo src={post.image} alt="" sizes="768px" priority /></div>
      <div className="mt-10 grid gap-6 text-lg leading-relaxed">{post.body.map((p) => <Reveal key={p}><p>{p}</p></Reveal>)}</div>
      <Link href="/blog" className="mt-10 inline-block text-gold underline underline-offset-4">Back to all posts</Link>
    </article>
  );
}
