"use client";

import { track } from "@vercel/analytics";
import { availability, calendarLink, person } from "@/content/site";
import type { Ui } from "@/content/ui";

/** Plutajući "Book a call". Uvijek vidljiv, na svakoj stranici, bez zatvaranja. */
export default function FloatingCTA({ t }: { t: Ui["fcta"] }) {
  return (
    <div className="dd-fcta">
      <a
        href={calendarLink}
        target="_blank"
        rel="noopener noreferrer"
        className="dd-fcta-main"
        onClick={() => track("floating_cta_click")}
      >
        <span className="dd-fcta-avatar">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={person.avatar} alt="" width={36} height={36} />
          <span className="dd-fcta-dot" aria-hidden="true" />
        </span>
        <span className="dd-fcta-text">
          <span className="dd-fcta-eyebrow">{availability || t.eyebrow}</span>
          <span className="dd-fcta-title">{t.title}</span>
        </span>
        <span className="dd-fcta-label-short">{t.short}</span>
        <span className="dd-fcta-arrow" aria-hidden="true">
          <svg viewBox="0 0 16 16" fill="none">
            <path d="M4 12L12 4M12 4H5.5M12 4v6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </a>
    </div>
  );
}
