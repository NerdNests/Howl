import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

const box = "w-full rounded-xl border border-gold/35 bg-mocha-deep px-4 text-ivory outline-none transition-colors focus:border-gold";

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; name: string; compact?: boolean };

export default function TextField({ label, className = "", compact, ...props }: Props) {
  return (
    <label className={`block ${className}`}>
      <span className={`block text-gold ${compact ? "mb-1 text-sm short:mb-0 short:text-xs" : "mb-2"}`}>{label}</span>
      <input {...props} className={`${compact ? "h-10 short:h-8" : "h-12"} ${box}`} />
    </label>
  );
}

export function TextArea({ label, className = "", ...props }: TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; name: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-gold">{label}</span>
      <textarea rows={5} {...props} className={`py-3 ${box}`} />
    </label>
  );
}
