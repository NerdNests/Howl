"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import LogoMark from "./LogoMark";

type Props = { src: string; alt: string; sizes?: string; priority?: boolean; className?: string };

/** Fills its (relative) parent. Shows the logo if the photo cannot load. */
export default function Photo({ src, alt, sizes = "(min-width: 1024px) 25vw, 50vw", priority, className = "" }: Props) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  // An error that happened before hydration never reaches onError.
  useEffect(() => {
    const img = ref.current;
    setFailed(!!img && img.complete && img.naturalWidth === 0 && img.loading !== "lazy");
  }, [src]);

  if (failed) {
    return (
      <span role="img" aria-label={alt} className="absolute inset-0 grid place-items-center bg-mocha-soft text-gold/50">
        <LogoMark className="size-2/5" />
      </span>
    );
  }
  return <Image ref={ref} src={src} alt={alt} fill sizes={sizes} priority={priority} onError={() => setFailed(true)} className={`object-cover ${className}`} />;
}
