"use client";

import { useEffect } from "react";

/** Naslov kartice na 404: Next ondje u HTML stavlja naslov iz layouta. */
export function DocumentTitle({ title }: { title: string }) {
  useEffect(() => {
    document.title = title;
  }, [title]);
  return null;
}
