import ListingView from "@/component/products/ListingView";

export const metadata = { title: "New arrivals" };

export default function Page() {
  return <ListingView title="New arrivals" intro="Just landed this season." only="new" />;
}
