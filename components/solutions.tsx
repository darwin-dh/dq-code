import { ArrowRight, BarChart3, FileCheck2, Monitor, Package, type LucideIcon } from "lucide-react";
import { SOLUTIONS, WHATSAPP_URL, type SolutionIcon } from "@/lib/site";

const ICONS: Record<SolutionIcon, LucideIcon> = {
  pos: Monitor,
  invoice: FileCheck2,
  stock: Package,
  reports: BarChart3,
};

export function Solutions() {
  return (
    <section id="soluciones" className="border-y border-line-soft bg-surface py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center lg:mb-14">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">Soluciones para tu negocio</h2>
          <p className="mt-2.5 text-sm text-muted sm:text-base">Herramientas conectadas para operar con orden desde el primer día.</p>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SOLUTIONS.map((s) => {
            const Icon = ICONS[s.icon];
            return (
              <article
                key={s.title}
                className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-line-soft bg-white p-6 transition-colors hover:border-navy-800/40"
              >
                <span className="absolute inset-x-0 top-0 h-0.5 bg-accent opacity-0 transition-opacity group-hover:opacity-100" />
                <div>
                  <span className="mb-5 flex size-10 items-center justify-center rounded-lg border border-line-soft bg-surface transition-colors group-hover:bg-navy group-hover:text-white">
                    <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mb-2 text-lg font-bold">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-ink">{s.text}</p>
                </div>
                <div className="mt-6 border-t border-surface pt-4">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-700"
                  >
                    Saber más
                    <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
