"use client";

import { Calculator, FileCheck2, IdCard, ScanLine, Users, type LucideIcon } from "lucide-react";
import { TOOLS, type ToolId } from "@/lib/site";
import { useTools } from "@/components/tools-context";
import { cn } from "@/lib/utils";

export const TOOL_ICONS: Record<ToolId, LucideIcon> = {
  ruc: IdCard,
  clave: ScanLine,
  xml: FileCheck2,
  iva: Calculator,
  rol: Users,
};

/** Dark quick-access bar under the hero: each tile opens its tool below. */
export function ToolsBar() {
  const { setActiveTool } = useTools();

  return (
    <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5" aria-label="Herramientas gratis">
      {TOOLS.map((tool, i) => {
        const Icon = TOOL_ICONS[tool.id];
        return (
          <a
            key={tool.id}
            href="#herramientas"
            onClick={() => setActiveTool(tool.id)}
            className={cn(
              "group flex items-center gap-3 rounded-lg border border-navy-800 bg-navy p-3.5 text-left text-white transition-colors hover:bg-navy-800",
              i === TOOLS.length - 1 && "col-span-2 sm:col-span-1"
            )}
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-white/10 transition-colors group-hover:bg-accent">
              <Icon aria-hidden="true" className="size-4" strokeWidth={1.75} />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-xs font-semibold">{tool.label}</span>
              <span className="block truncate text-[11px] text-slate-300">{tool.available ? "Gratis, úsala ya" : "Gratis, muy pronto"}</span>
            </span>
          </a>
        );
      })}
    </div>
  );
}
