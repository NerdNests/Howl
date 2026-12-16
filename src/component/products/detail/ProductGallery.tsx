import { useState, type RefObject } from "react";
import Icon from "@/UI/Icon";
import Photo from "@/UI/Photo";

type Props = {
  name: string;
  images: string[];
  selected: number;
  onSelect: (index: number) => void;
  media: RefObject<HTMLDivElement | null>;
};

export default function ProductGallery({ name, images, selected, onSelect, media }: Props) {
  const [zoom, setZoom] = useState<string | null>(null);

  return (
    <div className="min-w-0 lg:sticky lg:top-24">
      <div className="relative aspect-[4/5] max-h-[70svh] w-full overflow-hidden rounded-3xl bg-mocha-soft">
        <div
          ref={media}
          className="absolute inset-0 pointer-fine:cursor-zoom-in"
          onPointerMove={(event) => {
            if (event.pointerType !== "mouse") return;
            const rect = event.currentTarget.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width;
            const y = (event.clientY - rect.top) / rect.height;
            setZoom(`${x * 100}% ${y * 100}%`);
          }}
          onPointerLeave={() => setZoom(null)}
        >
          <div
            className="absolute inset-0 motion-safe:transition-transform motion-safe:duration-500"
            style={{ transform: zoom ? "scale(1.6)" : "none", transformOrigin: zoom ?? "center" }}
          >
            <Photo key={images[selected]} src={images[selected]} alt={`${name}, view ${selected + 1}`} sizes="(min-width: 1024px) 50vw, 100vw" priority={selected === 0} />
          </div>
        </div>
        {images.length > 1 && (
          <div className="absolute inset-x-4 bottom-4 flex items-center justify-between pointer-events-none">
            <span aria-live="polite" className="rounded-full bg-mocha-deep/85 px-4 py-2 text-sm tabular-nums">
              {selected + 1} / {images.length}
            </span>
            <div className="pointer-events-auto flex gap-2">
              {[-1, 1].map((step) => (
                <button
                  key={step}
                  type="button"
                  aria-label={step === -1 ? "Previous image" : "Next image"}
                  onClick={() => onSelect((selected + step + images.length) % images.length)}
                  className="grid size-11 place-items-center rounded-full bg-ivory text-mocha-deep hover:bg-gold"
                >
                  <Icon name="chevron" className={step === -1 ? "size-5 rotate-90" : "size-5 -rotate-90"} />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      {images.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-3">
          {images.map((src, index) => (
            <button
              type="button"
              key={src}
              aria-label={`Show image ${index + 1} of ${name}`}
              aria-pressed={selected === index}
              onClick={() => onSelect(index)}
              className="relative h-24 w-20 overflow-hidden rounded-xl border-2 border-transparent opacity-65 hover:opacity-100 aria-pressed:border-gold aria-pressed:opacity-100"
            >
              <Photo src={src} alt="" sizes="80px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}