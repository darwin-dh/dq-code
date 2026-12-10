"use client";

import { useState } from "react";
import { Search, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useTools } from "@/components/tools-context";
import { WhatsappIcon } from "@/components/whatsapp-icon";
import { TOOLS, WHATSAPP_URL, type Tool } from "@/lib/site";
import { IESS_PERSONAL_RATE, IVA_RATE, money, parseAccessKey, validateCedulaRuc } from "@/lib/validators";
import { cn } from "@/lib/utils";

const TONE = {
  neutral: "border-line-soft bg-white text-muted",
  ok: "border-emerald-200 bg-ok-soft text-ok",
  bad: "border-red-200 bg-bad-soft text-bad",
};

const inputClass =
  "h-11 w-full rounded-lg border border-line bg-white px-3.5 font-mono text-sm text-navy placeholder:text-slate-400 focus:border-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40";

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-semibold">
        {label}
      </label>
      {children}
    </div>
  );
}

function RucPanel() {
  const [value, setValue] = useState("");
  const r = validateCedulaRuc(value);
  return (
    <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-2">
      <Field id="ruc-input" label="Cédula o RUC">
        <div className="relative flex items-center">
          <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 size-4 text-slate-400" />
          <input
            id="ruc-input"
            inputMode="numeric"
            maxLength={13}
            placeholder="1712345678001"
            value={value}
            onChange={(e) => setValue(e.target.value.replace(/\D/g, ""))}
            className={cn(inputClass, "pl-10")}
          />
        </div>
      </Field>
      <div role="status" className={cn("flex min-h-11 items-center justify-between gap-3 rounded-lg border px-4 text-xs font-medium", TONE[r.tone])}>
        <span>{r.message}</span>
        <span className="font-mono text-[11px] opacity-70">Módulo 10</span>
      </div>
    </div>
  );
}

function ClavePanel() {
  const [value, setValue] = useState("");
  const digits = value.replace(/\D/g, "");
  const info = parseAccessKey(digits);
  return (
    <div className="flex flex-col gap-4">
      <Field id="clave-input" label="Clave de acceso SRI (49 dígitos)">
        <input
          id="clave-input"
          inputMode="numeric"
          maxLength={49}
          placeholder="Pega aquí los 49 dígitos"
          value={value}
          onChange={(e) => setValue(e.target.value.replace(/\D/g, ""))}
          className={cn(inputClass, "text-xs sm:text-sm")}
        />
      </Field>
      {!info ? (
        <p role="status" className="flex min-h-11 items-center rounded-lg border border-line-soft bg-white px-4 text-xs text-muted">
          {digits.length ? `${digits.length} de 49 dígitos.` : "Extrae fecha, tipo de comprobante, RUC, ambiente y número al instante."}
        </p>
      ) : (
        <div role="status" className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {[
            ["Fecha", info.date],
            ["Comprobante", info.docType],
            ["RUC emisor", info.ruc],
            ["Ambiente", info.environment],
            ["Número", info.number],
          ].map(([k, v]) => (
            <div key={k} className="rounded-lg border border-line-soft bg-white px-3 py-2">
              <p className="text-[11px] text-muted">{k}</p>
              <p className="truncate font-mono text-xs font-semibold">{v}</p>
            </div>
          ))}
          <div className={cn("rounded-lg border px-3 py-2", info.checkOk ? TONE.ok : TONE.bad)}>
            <p className="text-[11px]">Dígito verificador</p>
            <p className="font-mono text-xs font-semibold">{info.checkOk ? "Correcto" : "No coincide"}</p>
          </div>
        </div>
      )}
    </div>
  );
}

function IvaPanel() {
  const [base, setBase] = useState("100");
  const n = parseFloat(base) || 0;
  const iva = Math.round(n * IVA_RATE * 100) / 100;
  return (
    <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-3">
      <Field id="iva-base" label="Monto sin IVA (USD)">
        <input id="iva-base" type="number" min="0" step="0.01" value={base} onChange={(e) => setBase(e.target.value)} className={inputClass} />
      </Field>
      <div className="flex h-11 items-center justify-between rounded-lg border border-line-soft bg-white px-4">
        <span className="text-xs text-muted">IVA 15 %</span>
        <span className="font-mono text-sm font-semibold">{money(iva)}</span>
      </div>
      <div className="flex h-11 items-center justify-between rounded-lg bg-navy px-4 text-white">
        <span className="text-xs text-slate-300">Total con IVA</span>
        <span className="font-mono text-sm font-bold">{money(n + iva)}</span>
      </div>
    </div>
  );
}

function RolPanel() {
  const [salary, setSalary] = useState("470");
  const n = parseFloat(salary) || 0;
  const iess = Math.round(n * IESS_PERSONAL_RATE * 100) / 100;
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-3">
        <Field id="rol-sueldo" label="Sueldo mensual (USD)">
          <input id="rol-sueldo" type="number" min="0" step="1" value={salary} onChange={(e) => setSalary(e.target.value)} className={inputClass} />
        </Field>
        <div className="flex h-11 items-center justify-between rounded-lg border border-line-soft bg-white px-4">
          <span className="text-xs text-muted">Aporte IESS 9,45 %</span>
          <span className="font-mono text-sm font-semibold text-ink">-{money(iess)}</span>
        </div>
        <div className="flex h-11 items-center justify-between rounded-lg bg-navy px-4 text-white">
          <span className="text-xs text-slate-300">Líquido a recibir</span>
          <span className="font-mono text-sm font-bold">{money(n - iess)}</span>
        </div>
      </div>
      <p className="text-xs text-muted">Cálculo rápido del aporte personal. El rol completo, con décimos y horas extra, lo genera el sistema DQ Code.</p>
    </div>
  );
}

function ComingSoon({ tool }: { tool: Tool }) {
  const message = encodeURIComponent(`Hola, avísame cuando esté lista la herramienta "${tool.label}".`);
  return (
    <div className="flex flex-col items-center justify-between gap-4 rounded-lg border border-dashed border-line bg-white p-5 sm:flex-row">
      <div className="flex items-center gap-3.5">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-line-soft bg-surface">
          <Upload aria-hidden="true" className="size-5" strokeWidth={1.75} />
        </span>
        <div>
          <p className="text-sm font-semibold">{tool.label}: muy pronto</p>
          <p className="mt-0.5 text-xs text-muted">{tool.description}</p>
        </div>
      </div>
      <Dialog>
        <DialogTrigger asChild>
          <Button size="sm">Avísame cuando esté</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{tool.label} viene pronto</DialogTitle>
            <DialogDescription>
              Estoy terminando esta herramienta. Escríbeme y te aviso por WhatsApp apenas esté lista, gratis como las demás.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button asChild variant="accent">
              <a href={`${WHATSAPP_URL}?text=${message}`} target="_blank" rel="noopener noreferrer">
                <WhatsappIcon />
                Avísame por WhatsApp
              </a>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

const PANELS = { ruc: RucPanel, clave: ClavePanel, iva: IvaPanel, rol: RolPanel };

export function SriTools() {
  const { activeTool, setActiveTool } = useTools();
  const tool = TOOLS.find((t) => t.id === activeTool) ?? TOOLS[0];
  const Panel = tool.available && tool.id !== "xml" ? PANELS[tool.id] : null;

  return (
    <section id="herramientas" className="border-t border-surface bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">Herramientas SRI gratis</h2>
          <p className="mt-2.5 text-sm text-muted sm:text-base">Consultas y utilidades rápidas para tu día a día.</p>
        </div>

        <div role="tablist" aria-label="Utilidades SRI" className="mb-8 flex flex-wrap justify-center gap-2">
          {TOOLS.map((t) => {
            const on = t.id === tool.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={on}
                aria-controls="tool-panel"
                onClick={() => setActiveTool(t.id)}
                className={cn(
                  "min-h-11 rounded-lg border px-4 text-xs font-medium transition-colors sm:text-sm",
                  on ? "border-navy bg-navy text-white" : "border-line-soft bg-white text-ink hover:border-line hover:text-navy"
                )}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div id="tool-panel" role="tabpanel" aria-labelledby={`tab-${tool.id}`} className="rounded-xl border border-line-soft bg-surface p-6 sm:p-8">
          <div key={tool.id} className="tab-panel">
            {Panel ? <Panel /> : <ComingSoon tool={tool} />}
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-muted">
          Herramientas independientes, no oficiales del SRI. Todo se calcula en tu navegador: no guardamos tus datos.
        </p>
      </div>
    </section>
  );
}
