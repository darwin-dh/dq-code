import { Button } from "@/components/ui/button";
import { WhatsappIcon } from "@/components/whatsapp-icon";
import { NAV_LINKS, WHATSAPP_URL } from "@/lib/site";

export function Footer() {
  return (
    <footer id="contacto" className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">¿Listo para ordenar tu negocio?</h2>
            <p className="mt-2 text-sm text-slate-300 sm:text-base">Escríbeme y vemos qué necesitas. Sin compromiso.</p>
          </div>
          <Button asChild variant="accent">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <WhatsappIcon />
              Escribir por WhatsApp
            </a>
          </Button>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="mb-3 flex items-center gap-3">
                <span className="flex size-8 items-center justify-center rounded-lg bg-white font-display text-xs font-extrabold text-navy">DQ</span>
                <span className="font-display text-base font-bold">DQ Code</span>
              </div>
              <p className="max-w-xs text-sm leading-relaxed text-slate-400">
                Sistema POS, facturación electrónica SRI y desarrollo web a medida para negocios en Ecuador.
              </p>
            </div>
            <nav aria-label="Menú del pie" className="lg:col-span-3">
              <h3 className="mb-3.5 text-xs font-semibold text-slate-300">Menú</h3>
              <ul className="space-y-1 text-sm text-slate-400">
                {NAV_LINKS.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="inline-flex min-h-9 items-center hover:text-white">{l.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="lg:col-span-3">
              <h3 className="mb-3.5 text-xs font-semibold text-slate-300">Contacto</h3>
              <ul className="space-y-1 text-sm text-slate-400">
                <li>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center hover:text-white">
                    WhatsApp
                  </a>
                </li>
                <li className="flex min-h-9 items-center">Quito, Ecuador</li>
                <li className="flex min-h-9 items-center">dqcode3@gmail.com</li>
              </ul>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
            <p>© {new Date().getFullYear()} DQ Code. Todos los derechos reservados.</p>
            <p>Hecho en Quito, Ecuador</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
