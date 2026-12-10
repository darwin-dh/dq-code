import { ArrowRight } from "lucide-react";
import { PROJECTS, type Project } from "@/lib/site";

function Preview({ project }: { project: Project }) {
  if (project.preview === "photo" && project.image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={project.image} alt={`Página de inicio de ${project.name}`} className="block w-[92%] mix-blend-multiply" />
    );
  }

  if (project.preview === "candles") {
    return (
      <div aria-hidden="true" className="grid w-full grid-cols-12 items-center gap-3 px-5">
        <div className="col-span-7">
          <p className="font-display text-sm font-bold leading-snug text-stone-900">Aromas artesanales en cera de soya</p>
          <span className="mt-2 inline-block rounded bg-stone-900 px-2.5 py-1 text-[10px] font-medium text-white">Explorar aromas</span>
        </div>
        <div className="col-span-5 flex justify-center">
          <div className="relative flex h-20 w-16 flex-col items-center justify-end rounded-b-md rounded-t-lg border border-amber-300/80 bg-amber-100 p-2 shadow-sm">
            <div className="-mt-5 mb-2 h-3 w-1.5 rounded-full bg-accent" />
            <div className="flex h-7 w-full items-center justify-center rounded border border-stone-200 bg-white/90">
              <span className="font-mono text-[7px] uppercase tracking-wider text-stone-600">Sándalo</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="grid w-full grid-cols-12 items-center gap-3 px-5">
      <div className="col-span-6">
        <p className="font-display text-sm font-bold leading-snug">Bicicletas y equipamiento</p>
        <p className="mt-1 font-mono text-[10px] text-muted">Ruta y montaña</p>
      </div>
      <div className="col-span-6 flex justify-center">
        <svg className="h-16 w-24 text-navy" viewBox="0 0 120 75" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
          <circle cx="26" cy="52" r="17" />
          <circle cx="94" cy="52" r="17" />
          <path d="M26 52 L50 26 L80 26 L94 52" />
          <path d="M50 26 L60 52 L26 52" />
          <path d="M80 26 L75 16 L86 16" />
          <path d="M46 20 L54 20" />
        </svg>
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="proyectos" className="bg-navy py-16 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center lg:mb-14">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">Proyectos que he hecho</h2>
          <p className="mt-2.5 text-sm text-slate-300 sm:text-base">Sitios web y tiendas online para marcas reales.</p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROJECTS.map((p) => (
            <article key={p.name} className="group flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-white text-navy">
              <div>
                <div className="flex items-center justify-between border-b border-line-soft bg-surface px-3.5 py-2" aria-hidden="true">
                  <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-slate-300" />
                    <span className="size-2 rounded-full bg-slate-300" />
                    <span className="size-2 rounded-full bg-slate-300" />
                  </span>
                  <span className="font-mono text-[10px] text-muted">{p.domain}</span>
                  <span className="w-6" />
                </div>
                <div className="flex aspect-[16/10] items-center justify-center overflow-hidden" style={{ background: p.tint }}>
                  <Preview project={p} />
                </div>
                <div className="p-6">
                  <span className="mb-3 inline-block rounded bg-accent-50 px-2.5 py-0.5 text-[11px] font-semibold text-accent-700">{p.type}</span>
                  <h3 className="mb-2 text-lg font-bold">{p.name}</h3>
                  <p className="text-sm leading-relaxed text-ink">{p.text}</p>
                </div>
              </div>
              <div className="px-6 pb-6">
                <a
                  href={p.url}
                  target={p.url.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-700"
                >
                  Ver sitio
                  <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
