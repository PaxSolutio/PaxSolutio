import type { LeadPayload } from "@/types/lead";
import { trackLead } from "@/lib/tracking/analytics";
import { getOrigin } from "@/lib/tracking/attribution";

export async function submitLead(input: LeadPayload) {
  /*
   * Origine de la visite (Google, Instagram, Leboncoin, catalogue…),
   * jointe à la demande pour savoir d'où viennent les devis.
   */
  const origine = getOrigin();
  const data: LeadPayload = {
    ...input,
    payload: { ...(input.payload ?? {}), origine },
  };

  const response = await fetch("/api/leads", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Impossible d'envoyer la demande."
    );
  }

  /*
   * Mémorise qu'une demande a été envoyée depuis ce navigateur,
   * pour ne plus proposer la fenêtre « Alertes arrivages ».
   */
  try {
    window.localStorage.setItem("pax-lead-envoye", String(Date.now()));
  } catch {
    /* stockage indisponible : sans conséquence */
  }

  trackLead({
    formType: String(input.payload?.projectType ?? input.type),
    canal: origine.canal,
  });

  return result;
}