import ListingView from "@/component/products/ListingView";

export const metadata = { title: "All products" };

export default function Page() {
  return <ListingView title="All products" intro="Everything in the store."  />;
}
