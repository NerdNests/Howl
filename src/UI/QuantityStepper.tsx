export default function QuantityStepper({ value, onChange, label }: { value: number; onChange: (v: number) => void; label: string }) {
  const btn = "grid size-11 place-items-center text-xl transition-colors hover:text-amber-bright";
  return (
    <div role="group" aria-label={`Quantity of ${label}`} className="inline-flex items-center rounded-full border border-current/35">
      <button type="button" className={btn} onClick={() => onChange(value - 1)} aria-label="Decrease quantity">−</button>
      <span className="w-6 text-center tabular-nums" aria-live="polite">{value}</span>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} aria-label="Increase quantity">+</button>
    </div>
  );
}
