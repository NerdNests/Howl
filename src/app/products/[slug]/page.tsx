import { notFound } from "next/navigation";
import ProductDetailView from "@/component/products/detail/ProductDetailView";
import { getProduct, products } from "@/lib/products";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props) {
  const p = getProduct((await params).slug);
  return { title: p?.name, description: p?.summary };
}

export default async function Page({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  return <ProductDetailView key={p.slug} product={p} />;
}
