"use client";

import { openConsentSettings } from "@/lib/tracking/consent";

export default function ManageCookiesButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openConsentSettings} className={className}>
      Gérer les cookies
    </button>
  );
}
