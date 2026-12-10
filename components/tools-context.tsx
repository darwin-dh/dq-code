"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { ToolId } from "@/lib/site";

// Shared state so the dark bar under the hero can open a tool's tab.
interface ToolsState {
  activeTool: ToolId;
  setActiveTool: (id: ToolId) => void;
}

const ToolsContext = createContext<ToolsState | null>(null);

export function ToolsProvider({ children }: { children: ReactNode }) {
  const [activeTool, setActiveTool] = useState<ToolId>("ruc");
  return <ToolsContext.Provider value={{ activeTool, setActiveTool }}>{children}</ToolsContext.Provider>;
}

export function useTools() {
  const ctx = useContext(ToolsContext);
  if (!ctx) throw new Error("useTools must be used inside <ToolsProvider>");
  return ctx;
}
