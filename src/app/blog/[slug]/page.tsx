import { notFound } from "next/navigation";
import BlogPost from "@/component/blog/post/BlogPost";
import { posts } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return { title: posts.find((p) => p.slug === slug)?.title };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  return <BlogPost post={post} />;
}
