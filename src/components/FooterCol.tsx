"use client";

import { useId, useState } from "react";
import Link from "next/link";

/** Stupac footera. Na mobitelu je zatvorena grupa, na širem ekranu uvijek otvoren (CSS). */
export function FooterCol({ title, links }: { title: string; links: { t: string; h: string }[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="ft-col">
      <div className="ft-title">{title}</div>
      <button type="button" className="ft-toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        {title}
        <span className={`dd-acc-ind${open ? " open" : ""}`} aria-hidden="true">+</span>
      </button>
      <div id={id} className={`ft-links${open ? " open" : ""}`}>
        {links.map((l) => (
          <Link key={l.t + l.h} href={l.h} className="dd-link-hover">
            {l.t}
          </Link>
        ))}
      </div>
    </div>
  );
}
