import { notFound } from "next/navigation";
import PolicyView from "@/component/policies/PolicyView";
import { policies } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => policies.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return { title: policies.find((p) => p.slug === slug)?.title };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!policies.some((p) => p.slug === slug)) notFound();
  return <PolicyView slug={slug} />;
}
