"use client";

import { useEffect, useState } from "react";
import CallbackDialog from "./CallbackDialog";
import { submitLead } from "@/lib/leads/submitLead";
import type { LeadPayload } from "@/types/lead";

/*
 * Ouvre la fenêtre « Appelez-moi » quand on clique sur un élément portant data-px-rappel, n'importe où dans la page.
 */
export default function CallbackHost() {
  const [open, setOpen] = useState(false);
  /* Met l'envoi des demandes de l'ancien site (origine du visiteur, mesure d'audience) à disposition des scripts des pages. */
  useEffect(() => {
    (window as unknown as { __pxSubmitLead?: (p: LeadPayload) => Promise<unknown> }).__pxSubmitLead = submitLead;
  }, []);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element).closest?.("[data-px-rappel]")) setOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return <CallbackDialog open={open} onClose={() => setOpen(false)} />;
}
