import { silhueta } from "@/lib/geo";

/** Contorno do país, usado como marca visual nas páginas e listas. */
export function Silhueta({ iso, className }: { iso: string; className?: string }) {
  const d = silhueta(iso);
  if (!d) return null;
  return (
    <svg className={className ? `silhueta ${className}` : "silhueta"} viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <path d={d} />
    </svg>
  );
}
