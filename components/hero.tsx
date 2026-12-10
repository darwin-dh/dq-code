import { ArrowRight, MonitorSmartphone, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DemoDialog } from "@/components/demo-dialog";
import { PosMockup } from "@/components/pos-mockup";
import { ToolsBar } from "@/components/tools-bar";
import { WHATSAPP_URL } from "@/lib/site";

export function Hero() {
  return (
    <section id="inicio" className="bg-white pb-16 pt-6 lg:pb-24 lg:pt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="architectural-grid rounded-xl border border-line-soft bg-surface p-6 sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col items-start lg:col-span-5">
              <p className="mb-6 inline-flex items-center gap-2 rounded-md border border-line-soft bg-white px-3 py-1 text-xs font-semibold text-navy-800">
                <span className="size-1.5 rounded-full bg-accent" />
                Sistema POS DQ Code
              </p>
              <h1 className="mb-5 text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-4xl lg:text-[44px]">
                Vende, factura y controla tu restaurante.
              </h1>
              <p className="mb-8 max-w-md text-base leading-relaxed text-ink sm:text-[17px]">
                Mesas, comandas, caja y facturación electrónica SRI en un solo sistema.
              </p>
              <div className="flex flex-wrap items-center gap-3.5">
                <DemoDialog>
                  <Button variant="accent">
                    Ver demo
                    <ArrowRight />
                  </Button>
                </DemoDialog>
                <Button asChild variant="outline">
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    Hablemos
                  </a>
                </Button>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-line-soft pt-6 text-xs text-muted">
                <span className="flex items-center gap-2">
                  <ShieldCheck aria-hidden="true" className="size-4 text-navy-800" strokeWidth={1.75} />
                  Facturación electrónica SRI
                </span>
                <span className="flex items-center gap-2">
                  <MonitorSmartphone aria-hidden="true" className="size-4 text-navy-800" strokeWidth={1.75} />
                  Tablet, PC y móvil
                </span>
              </div>
            </div>
            <div className="lg:col-span-7">
              <PosMockup />
            </div>
          </div>
        </div>
        <ToolsBar />
      </div>
    </section>
  );
}
