"use client";

import { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { NAV_LINKS, WHATSAPP_URL } from "@/lib/site";
import { WhatsappIcon } from "@/components/whatsapp-icon";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line-soft bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#inicio" className="group flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-lg bg-navy font-display text-sm font-extrabold tracking-tight text-white transition-colors group-hover:bg-navy-800">
            DQ
          </span>
          <span className="flex flex-col">
            <span className="whitespace-nowrap font-display text-[17px] font-bold leading-none tracking-tight">DQ Code</span>
            <span className="mt-0.5 hidden whitespace-nowrap text-[11px] font-medium tracking-wide text-muted sm:inline md:max-lg:hidden">POS &amp; SRI Ecuador</span>
          </span>
        </a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-5 md:flex lg:gap-8">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              aria-current={i === 0 ? "page" : undefined}
              className={cn(
                "whitespace-nowrap border-b-2 py-1 text-sm font-medium transition-colors",
                i === 0 ? "border-accent text-navy" : "border-transparent text-ink hover:text-navy"
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 shrink-0 rounded-lg border border-line bg-white px-4 text-sm font-medium transition-colors hover:border-navy hover:bg-surface-50"
          >
            <WhatsappIcon className="size-4 text-ok" />
            <span className="md:max-lg:sr-only">WhatsApp</span>
          </a>
          <a
            href="#instalar"
            className="hidden h-11 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:inline-flex"
          >
            <Download className="size-4" aria-hidden="true" />
            <span className="whitespace-nowrap">Instalar POS</span>
          </a>
          <button
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="flex size-11 items-center justify-center rounded-lg hover:bg-surface md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Menú móvil" className="border-t border-line-soft bg-white md:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-4 py-2">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center text-[15px] font-medium">
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pb-2 pt-1">
              <a
                href="#instalar"
                onClick={() => setOpen(false)}
                className="flex h-12 items-center justify-center gap-2 rounded-lg bg-accent text-[15px] font-semibold text-white"
              >
                <Download className="size-4" aria-hidden="true" />
                Instalar POS
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
