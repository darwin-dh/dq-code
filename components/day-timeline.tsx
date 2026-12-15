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
    <li className="flex flex-col">
      <div className="mb-4 flex items-center gap-3">
        <span className={cn("rounded-md px-2.5 py-1 font-mono text-xs font-semibold text-white", highlight ? "bg-accent" : "bg-navy")}>{time}</span>
        <span className="text-xs font-medium text-muted">{label}</span>
      </div>
      <div className="mb-4 flex h-36 flex-col justify-center rounded-xl border border-line-soft bg-surface p-4">{children}</div>
      <h3 className="mb-1.5 text-base font-bold">{title}</h3>
      <p className="text-sm leading-relaxed text-ink">{text}</p>
    </li>
  );
}

const card = "rounded-lg border border-line-soft bg-white p-3";

export function DayTimeline() {
  return (
    <section id="instalar" className="border-t border-line-soft bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center lg:mb-16">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">Instala en minutos</h2>
          <p className="mt-2.5 text-sm text-muted sm:text-base">De la descarga a tu primera venta, sin complicaciones.</p>
        </div>

        <div className="relative">
          <div aria-hidden="true" className="absolute left-[8%] right-[8%] top-[18px] hidden h-px bg-line-soft lg:block" />
          <ol className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <Moment time="Paso 1" label="Instalación" title="Instala el sistema" text="Descarga y ejecuta el instalador en tu equipo.">
              <div className={card}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-bold">Instalando DQ Code</span>
                  <span className="font-mono text-[10px] text-muted">.exe</span>
                </div>
                <div aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-slate-200">
                  <div className="h-full w-3/4 rounded-full bg-navy" />
                </div>
                <p className="mt-2 font-mono text-[11px] text-muted">Copiando archivos…</p>
              </div>
            </Moment>

            <Moment time="Paso 2" label="Configuración" title="Configura tu negocio" text="Ajusta la información de tu empresa, sucursales y más.">
              <div className={cn(card, "space-y-1.5 text-[11px]")}>
                <div className="flex justify-between gap-2"><span className="text-muted">Empresa</span><span className="font-medium text-navy">Mi restaurante</span></div>
                <div className="flex justify-between gap-2"><span className="text-muted">Establecimiento</span><span className="font-mono text-navy">001</span></div>
                <div className="flex justify-between gap-2"><span className="text-muted">Sucursal</span><span className="font-medium text-navy">Matriz</span></div>
              </div>
            </Moment>

            <Moment time="Paso 3" label="Catálogo" title="Carga tu información" text="Agrega tu catálogo de productos y define precios.">
              <div className={card}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-bold">Productos</span>
                  <span className="rounded bg-accent-50 px-1.5 py-0.5 text-[10px] font-semibold text-accent-700">+ Nuevo</span>
                </div>
                <div className="space-y-1 text-[11px] text-ink">
                  <div className="flex justify-between"><span>Encebollado</span><span className="font-mono text-navy">$6.50</span></div>
                  <div className="flex justify-between"><span>Jugo natural</span><span className="font-mono text-navy">$2.50</span></div>
                </div>
              </div>
            </Moment>

            <Moment time="Paso 4" label="Listo" highlight title="¡Empieza a usarlo!" text="Gestiona tus ventas, controla tu negocio y mucho más.">
              <div className={cn(card, "flex items-center gap-3")}>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-emerald-200 bg-ok-soft text-ok">
                  <Check aria-hidden="true" className="size-4" strokeWidth={2.4} />
                </span>
                <div>
                  <p className="text-xs font-bold">Todo listo</p>
                  <p className="mt-0.5 text-[11px] text-muted">Ya puedes registrar tu primera venta.</p>
                </div>
              </div>
            </Moment>
          </ol>
        </div>

        <div className="mt-12 text-center">
          <Button asChild>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              Instala ahora
              <ArrowRight className="text-accent-soft" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
