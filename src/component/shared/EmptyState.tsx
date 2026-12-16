import Button from "@/UI/Button";
import LogoMark from "@/UI/LogoMark";

export default function EmptyState({ text, href, cta }: { text: string; href: string; cta: string }) {
  return (
    <div className="grid justify-items-center gap-5 py-10 text-center">
      <LogoMark className="size-32 text-gold" />
      <p className="text-lg">{text}</p>
      <Button href={href}>{cta}</Button>
    </div>
  );
}
