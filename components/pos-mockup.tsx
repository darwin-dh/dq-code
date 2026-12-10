import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const PRODUCTS = [
  { name: "Lomo saltado", note: "Término medio", price: "$12.00", qty: 2 },
  { name: "Ceviche mixto", note: "Con chifle y tostado", price: "$12.50", qty: 1 },
  { name: "Seco de chivo", note: "Arroz amarillo", price: "$10.50", qty: 0 },
  { name: "Limonada imperial", note: "Jarra personal", price: "$2.50", qty: 2 },
  { name: "Encocado mixto", note: "Camarón y pescado", price: "$13.00", qty: 0 },
  { name: "Churrasco completo", note: "Huevo y maduro", price: "$9.75", qty: 0 },
];

const ORDER = [
  { qty: 2, name: "Lomo saltado", total: "$24.00" },
  { qty: 1, name: "Ceviche mixto", total: "$12.50" },
  { qty: 2, name: "Limonada imperial", total: "$5.00" },
];

/** POS screen inside a tablet, drawn in code so it stays sharp. */
export function PosMockup() {
  return (
    <div className="relative">
      <div
        role="img"
        aria-label="Pantalla del POS de DQ Code: platos, la cuenta de la Mesa 04 y el botón de cobrar"
        className="rounded-xl border border-navy-800 bg-navy-950 p-2.5 shadow-[0_20px_50px_rgba(11,25,44,0.14)] sm:p-3.5"
      >
        <div className="overflow-hidden rounded-lg border border-line-soft bg-white">
          <div className="flex items-center justify-between bg-navy px-4 py-2.5 text-xs text-white">
            <div className="flex items-center gap-2.5">
              <span className="rounded bg-accent px-1.5 py-0.5 font-display text-[10px] font-bold">DQ</span>
              <span className="font-medium text-slate-100">Restaurante El Punto</span>
              <span className="hidden text-slate-400 sm:inline">• Caja principal</span>
            </div>
            <div className="flex items-center gap-3 font-mono text-[11px] text-slate-300">
              <span className="inline-flex items-center gap-1.5 text-emerald-400">
                <span className="size-1.5 rounded-full bg-emerald-400" />
                SRI en línea
              </span>
              <span className="hidden sm:inline">13:24</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="border-b border-line-soft bg-surface-50 p-3.5 sm:p-4 md:col-span-7 md:border-b-0 md:border-r">
              <div className="mb-3.5 flex items-center gap-1.5 overflow-x-auto pb-1">
                {["Platos fuertes", "Entradas", "Bebidas", "Postres"].map((c, i) => (
                  <span
                    key={c}
                    className={cn(
                      "whitespace-nowrap rounded-md px-2.5 py-1 text-[11px] font-medium",
                      i === 0 ? "bg-navy text-white" : "border border-line-soft bg-white text-ink"
                    )}
                  >
                    {c}
                  </span>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {PRODUCTS.map((p) => (
                  <div
                    key={p.name}
                    className={cn("relative rounded-lg bg-white p-2.5", p.qty ? "border-2 border-accent/80" : "border border-line-soft")}
                  >
                    {p.qty > 0 && (
                      <span className="absolute right-2 top-2 flex size-4 items-center justify-center rounded bg-accent font-mono text-[10px] font-bold text-white">
                        {p.qty}
                      </span>
                    )}
                    <p className="pr-5 text-xs font-semibold">{p.name}</p>
                    <p className="mt-0.5 text-[11px] text-muted">{p.note}</p>
                    <p className="mt-2 font-mono text-xs font-semibold">{p.price}</p>
                  </div>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-4 gap-1.5 border-t border-line-soft pt-2.5 text-center text-[10px] font-medium text-ink">
                {["Mesas", "Pedidos", "Caja", "Facturas"].map((t, i) => (
                  <div key={t} className={i === 0 ? "rounded bg-surface-200 py-1 font-semibold text-navy" : "rounded border border-line-soft bg-white py-1"}>
                    {t}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between bg-white p-3.5 sm:p-4 md:col-span-5">
              <div>
                <div className="flex items-center justify-between border-b border-line-soft pb-2.5">
                  <div>
                    <span className="text-xs font-bold">Mesa 04</span>
                    <span className="block text-[10px] text-muted">4 personas • Mesero: Carlos</span>
                  </div>
                  <span className="rounded border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-[10px] font-medium text-amber-800">Abierta</span>
                </div>
                <div className="space-y-2 border-b border-surface py-2.5 text-xs">
                  {ORDER.map((o) => (
                    <div key={o.name} className="flex items-start justify-between">
                      <div>
                        <span className="font-mono font-semibold">{o.qty}x</span>
                        <span className="ml-1 text-ink">{o.name}</span>
                      </div>
                      <span className="font-mono font-medium">{o.total}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-3">
                <div className="mb-3 space-y-1 text-[11px] text-muted">
                  <div className="flex justify-between"><span>Subtotal</span><span className="font-mono text-ink">$41.50</span></div>
                  <div className="flex justify-between"><span>IVA 15 %</span><span className="font-mono text-ink">$6.23</span></div>
                  <div className="flex justify-between border-t border-line-soft pt-1.5 text-sm font-bold text-navy"><span>Total</span><span className="font-mono">$47.73</span></div>
                </div>
                <div className="mb-2 grid grid-cols-2 gap-1.5">
                  <div className="rounded border border-line-soft py-1.5 text-center text-[11px] font-medium text-ink">Comanda</div>
                  <div className="rounded border border-line-soft py-1.5 text-center text-[11px] font-medium text-ink">Dividir</div>
                </div>
                <div className="w-full rounded-lg bg-accent py-2 text-center text-xs font-semibold tracking-tight text-white">Cobrar $47.73</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-3 rounded-lg border border-line-soft bg-white px-3.5 py-2.5 shadow-[0_8px_24px_rgba(11,25,44,0.08)] sm:absolute sm:-bottom-5 sm:-left-5 sm:mt-0">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-md border border-emerald-200 bg-ok-soft text-ok">
          <Check aria-hidden="true" className="size-4" strokeWidth={2.4} />
        </span>
        <div>
          <p className="text-xs font-semibold leading-tight">Factura autorizada por el SRI</p>
          <p className="mt-0.5 font-mono text-[10px] text-muted">001-001-000004821</p>
        </div>
      </div>
    </div>
  );
}
