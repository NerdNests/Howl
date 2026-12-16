import Button from "@/UI/Button";
import LogoMark from "@/UI/LogoMark";

export default function NotFoundView() {
  return (
    <section className="grid min-h-svh place-content-center justify-items-center gap-6 px-5 text-center">
      <LogoMark className="size-40 text-gold" />
      <h1 className="font-display text-5xl text-gold">This trail goes nowhere</h1>
      <p>The page you asked for does not exist.</p>
      <Button href="/products">Browse products</Button>
    </section>
  );
}
