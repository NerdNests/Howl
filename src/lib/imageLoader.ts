// Unsplash resizes on its CDN. Local files and other hosts pass through with a width hint.
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  const join = src.includes("?") ? "&" : "?";
  return src.startsWith("https://images.unsplash.com/")
    ? `${src}${join}auto=format&fit=crop&w=${width}&q=${quality ?? 75}`
    : `${src}${join}w=${width}`;
}
