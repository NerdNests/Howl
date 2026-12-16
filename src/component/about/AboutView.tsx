import CraftStory from "./CraftStory";
import Photo from "@/UI/Photo";
import PageHeading from "@/UI/PageHeading";
import Reveal from "@/UI/Reveal";
import { photo } from "@/lib/images";

export default function AboutView() {
  return (
    <>
      <section className="wrap pb-10 pt-32">
        <PageHeading title="About us" intro="Howl is a small store for clothing, footwear, bags and accessories that work hard and age well." />
        <Reveal>
          <div className="relative h-[60svh] overflow-hidden rounded-3xl bg-mocha-soft"><Photo src={photo("1555529771-835f59fc5efe")} alt="Clothes hanging on racks in a store" sizes="100vw" priority /></div>
        </Reveal>
      </section>
      <CraftStory />
    </>
  );
}
