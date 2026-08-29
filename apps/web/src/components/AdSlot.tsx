/**
 * Placeholder de anúncio. Em produção isso vira o container do AdSense (ou
 * similar), lazy-loaded. Mantido visualmente discreto e fora do fluxo de
 * conteúdo principal, pra não brigar com a experiência (ver docs/product-spec.md).
 */
export function AdSlot({ label = "publicidade", className = "" }: { label?: string; className?: string }) {
  return (
    <div
      className={`flex items-center justify-center rounded-md border border-dashed border-border bg-surface/50 py-6 font-mono text-xs uppercase tracking-wide text-muted ${className}`}
      aria-label="Espaço reservado para anúncio"
      data-ad-slot="true"
    >
      {label}
    </div>
  );
}
