/** The logo as a mask, so it takes the current text colour. */
export default function LogoMark({ className = "size-10" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{ mask: "url(/logo-mask.png) center / contain no-repeat", WebkitMask: "url(/logo-mask.png) center / contain no-repeat" }}
    />
  );
}