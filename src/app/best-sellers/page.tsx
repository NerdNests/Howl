import ListingView from "@/component/products/ListingView";

export const metadata = { title: "Best sellers" };

export default function Page() {
  return <ListingView title="Best sellers" intro="The pieces people come back for." only="best" />;
}
