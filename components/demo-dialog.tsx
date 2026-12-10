"use client";

import type { ReactNode } from "react";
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
import { WhatsappIcon } from "@/components/whatsapp-icon";
import { WHATSAPP_URL } from "@/lib/site";

const DEMO_MESSAGE = encodeURIComponent("Hola, quiero ver una demo del sistema POS de DQ Code.");

/** Modal that explains the demo and sends the visitor to WhatsApp. */
export function DemoDialog({ children }: { children: ReactNode }) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Mira el POS funcionando</DialogTitle>
          <DialogDescription>
            Te muestro el sistema en una videollamada corta: mesas, comandas, cobro y facturación electrónica SRI, con
            datos de tu propio negocio.
          </DialogDescription>
        </DialogHeader>
        <ul className="flex flex-col gap-2 text-[15px] text-ink">
          <li>Sin compromiso y sin instalar nada.</li>
          <li>Resuelvo tus dudas sobre facturación y el SRI.</li>
        </ul>
        <DialogFooter>
          <Button asChild variant="accent">
            <a href={`${WHATSAPP_URL}?text=${DEMO_MESSAGE}`} target="_blank" rel="noopener noreferrer">
              <WhatsappIcon />
              Agendar por WhatsApp
            </a>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
