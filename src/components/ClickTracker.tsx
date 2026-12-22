"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";
import { calendarLink } from "@/content/site";

/**
 * Bilježi klik na e-mail i na poziv kao događaj Vercel Analyticsa, bez kolačića
 * i bez osobnih podataka. Jedan slušač za cijelu stranicu, pa linkovi ostaju
 * obični <a>. Plutajući gumb ima svoj događaj (FloatingCTA).
 */
export function ClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.classList.contains("dd-fcta-main")) return;
      const page = window.location.pathname;
      if (a.href.startsWith("mailto:")) track("email_click", { page });
      else if (a.href.startsWith(calendarLink)) track("call_click", { page });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
