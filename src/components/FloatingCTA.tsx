"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { track } from "@vercel/analytics";
import { availability, calendarLink, person } from "@/content/site";

const DISMISS_KEY = "dd-cta-dismissed";

/**
 * Plutajući "Book a call". Pojavi se tek nakon hero sekcije, makne se kad je
 * na ekranu #contact ili footer (tamo već ima CTA), a na mobitelu se skloni
 * dok korisnik skrola prema dolje i vrati se na skrol gore.
 */
export default function FloatingCTA() {
  const [pastHero, setPastHero] = useState(false);
  const [scrollingDown, setScrollingDown] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [dismissed, setDismissed] = useState(true);
  const lastY = useRef(0);
  const pathname = usePathname();

  useEffect(() => {
    try {
      setDismissed(sessionStorage.getItem(DISMISS_KEY) === "1");
    } catch {
      setDismissed(false);
    }

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setPastHero(y > window.innerHeight * 0.7);
        const dy = y - lastY.current;
        if (Math.abs(dy) > 6) {
          setScrollingDown(dy > 0);
          lastY.current = y;
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // layout ostaje montiran pri navigaciji, pa se observer veže iznova po ruti
  useEffect(() => {
    // sakrij dok su sekcije s vlastitim CTA-om na ekranu
    const visible = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
        setBlocked(visible.size > 0);
      },
      { rootMargin: "0px 0px -80px 0px" },
    );
    document
      .querySelectorAll("#contact, footer, [data-hide-floating-cta]")
      .forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      setBlocked(false);
    };
  }, [pathname]);

  const shown = pastHero && !blocked && !dismissed;

  const dismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {}
  };

  return (
    <div
      className={`dd-fcta${shown ? " is-shown" : ""}${scrollingDown ? " is-tucked" : ""}`}
      aria-hidden={!shown}
    >
      <a
        href={calendarLink}
        target="_blank"
        rel="noopener noreferrer"
        className="dd-fcta-main"
        tabIndex={shown ? 0 : -1}
        onClick={() => track("floating_cta_click")}
      >
        <span className="dd-fcta-avatar">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={person.avatar} alt="" width={36} height={36} />
          <span className="dd-fcta-dot" aria-hidden="true" />
        </span>
        <span className="dd-fcta-text">
          <span className="dd-fcta-eyebrow">{availability || "Have a project in mind?"}</span>
          <span className="dd-fcta-title">Book a call with {person.name.split(" ")[0]}</span>
        </span>
        <span className="dd-fcta-label-short">Book a call</span>
        <span className="dd-fcta-arrow" aria-hidden="true">
          <svg viewBox="0 0 16 16" fill="none">
            <path d="M4 12L12 4M12 4H5.5M12 4v6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </a>
      <button
        type="button"
        className="dd-fcta-close"
        aria-label="Hide call button"
        tabIndex={shown ? 0 : -1}
        onClick={dismiss}
      >
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
