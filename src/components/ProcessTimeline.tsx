"use client";

import { useEffect, useRef, useState } from "react";
import type { HomeText } from "@/content/home";

/**
 * Koraci se pale redom kad uđu u ekran i ostaju upaljeni: linija do sljedećeg
 * kruga se napuni do kraja, pa se krug upali. Ništa ne stane na pola.
 */
export function ProcessTimeline({ steps, get }: { steps: HomeText["process"]["steps"]; get: string }) {
  const ref = useRef<HTMLOListElement>(null);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const items = Array.from(ref.current?.children ?? []);
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLit(items.length);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const i = items.indexOf(e.target);
          setLit((n) => Math.max(n, i + 1));
          io.unobserve(e.target);
        });
      },
      { rootMargin: "0px 0px -30% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <ol className="pr-steps" ref={ref}>
      {steps.map((step, i) => (
        <li
          key={step.title}
          className={`pr-step${i < lit ? " is-lit" : ""}${i + 1 < lit ? " is-linked" : ""}`}
        >
          <span className="pr-node" aria-hidden="true">
            {`0${i + 1}`}
          </span>
          <div className="pr-card">
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
            <span className="pr-gets">
              <span style={{ fontFamily: "var(--font-mono), monospace" }}>{get}</span>
              {step.gets}
            </span>
          </div>
        </li>
      ))}
    </ol>
  );
}
