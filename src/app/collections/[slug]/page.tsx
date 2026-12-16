import { notFound } from "next/navigation";
import ListingView from "@/component/products/ListingView";
import { collections, getCollection } from "@/lib/products";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => collections.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props) {
  return { title: getCollection((await params).slug)?.name };
}

export default async function Page({ params }: Props) {
  const c = getCollection((await params).slug);
  if (!c) notFound();
  return <ListingView key={c.slug} title={c.name} intro={c.line} collection={c.slug} />;
}
