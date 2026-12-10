import type { ReactNode } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

function Moment({ time, label, highlight, title, text, children }: {
  time: string;
  label: string;
  highlight?: boolean;
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col">
      <div className="mb-4 flex items-center gap-3">
        <span className={cn("rounded-md px-2.5 py-1 font-mono text-xs font-semibold text-white", highlight ? "bg-accent" : "bg-navy")}>{time}</span>
        <span className="text-xs font-medium text-muted">{label}</span>
      </div>
      <div className="mb-4 flex h-36 flex-col justify-center rounded-xl border border-line-soft bg-surface p-4">{children}</div>
      <h3 className="mb-1.5 text-base font-bold">{title}</h3>
      <p className="text-sm leading-relaxed text-ink">{text}</p>
    </div>
  );
}

const card = "rounded-lg border border-line-soft bg-white p-3";

export function DayTimeline() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center lg:mb-16">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">Un día en tu restaurante con DQ Code</h2>
          <p className="mt-2.5 text-sm text-muted sm:text-base">Del pedido a la factura, sin papeles ni cuadernos.</p>
        </div>

        <div className="relative">
          <div aria-hidden="true" className="absolute left-[8%] right-[8%] top-[18px] hidden h-px bg-line-soft lg:block" />
          <div className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <Moment time="12:15" label="Pedido" title="El mesero toma el pedido" text="Desde la tablet, en la mesa.">
              <div className={card}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-bold">Mesa 4</span>
                  <span className="rounded bg-accent-50 px-1.5 py-0.5 text-[10px] font-semibold text-accent-700">Nuevo</span>
                </div>
                <div className="space-y-1 text-[11px] text-ink">
                  <div className="flex justify-between"><span>2× Encebollado</span><span className="font-mono text-navy">$13.00</span></div>
                  <div className="flex justify-between"><span>1× Jugo natural</span><span className="font-mono text-navy">$2.50</span></div>
                </div>
              </div>
            </Moment>

            <Moment time="12:16" label="Cocina" title="La cocina lo recibe al instante" text="La comanda se imprime sola en su área.">
              <div className={card}>
                <div className="mb-1.5 border-b border-dashed border-line-soft pb-1.5 text-center">
                  <span className="block font-mono text-[10px] font-bold uppercase tracking-wider">Comanda • Cocina</span>
                  <span className="font-mono text-[10px] text-muted">Mesa 4 • 12:16</span>
                </div>
                <div className="space-y-1 font-mono text-[11px] text-ink">
                  <div>2× Encebollado</div>
                  <div>1× Jugo natural</div>
                </div>
              </div>
            </Moment>

            <Moment time="12:48" label="Cobro" title="Cobras y facturas en segundos" text="El SRI la autoriza y el cliente la recibe.">
              <div className={cn(card, "flex items-center gap-3")}>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-emerald-200 bg-ok-soft text-ok">
                  <Check aria-hidden="true" className="size-4" strokeWidth={2.4} />
                </span>
                <div>
                  <p className="text-xs font-bold">Factura autorizada</p>
                  <p className="mt-0.5 font-mono text-[11px] text-muted">Total $17.83, IVA incluido</p>
                </div>
              </div>
            </Moment>

            <Moment time="22:30" label="Cierre" highlight title="Cierras caja sin cuadernos" text="Ventas, pagos y horas pico en un reporte.">
              <div className={card}>
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[11px] font-medium text-muted">Cierre de caja</span>
                  <span className="text-[11px] font-bold text-ok">Cuadrado</span>
                </div>
                <div aria-hidden="true" className="grid h-10 grid-cols-5 items-end gap-1.5">
                  <div className="h-4 rounded-sm bg-slate-200" />
                  <div className="h-6 rounded-sm bg-slate-200" />
                  <div className="h-9 rounded-sm bg-navy" />
                  <div className="h-5 rounded-sm bg-slate-200" />
                  <div className="h-8 rounded-sm bg-accent" />
                </div>
              </div>
            </Moment>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Button asChild>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              Quiero verlo en mi negocio
              <ArrowRight className="text-accent-soft" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
