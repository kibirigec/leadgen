"use client";

import { useEffect, useState } from "react";
import Mark from "./Mark";
import { business } from "@/lib/business";

const links = [
  { href: "#experiences", label: "Experiences" },
  { href: "#activities", label: "Activities" },
  { href: "#field", label: "From the field" },
  { href: "#guests", label: "Guests" },
  { href: "#visit", label: "Visit" },
];

export default function SiteHeader() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          solid && !open ? "bg-night/85 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-bone"
            onClick={() => setOpen(false)}
          >
            <Mark className="h-7 w-7 text-gold" />
            <span className="font-display text-[0.95rem] leading-none font-semibold tracking-tight">
              Gabagambi
              <span className="block text-[0.58rem] tracking-[0.28em] text-sage uppercase">
                Adventures
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[0.8rem] text-bone/70 transition-colors hover:text-bone"
              >
                {l.label}
              </a>
            ))}
            <a
              href={`tel:${business.phoneIntl}`}
              className="rounded-full border border-gold/50 px-4 py-2 text-[0.78rem] text-gold transition-colors hover:bg-gold hover:text-night"
            >
              {business.phoneDisplay}
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative z-50 flex h-10 w-10 items-center justify-center md:hidden"
          >
            <span className="sr-only">Menu</span>
            <span className="flex flex-col gap-[5px]">
              <span
                className={`block h-px w-6 bg-bone transition-transform duration-300 ${
                  open ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-px w-6 bg-bone transition-opacity ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`block h-px w-6 bg-bone transition-transform duration-300 ${
                  open ? "-translate-y-[6px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Mobile sheet — sibling of <header>, never nested inside it. */}
      <div
        className={`fixed inset-0 z-40 bg-forest transition-[opacity,visibility] duration-400 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav className="flex h-full flex-col justify-center gap-2 px-8">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: `${open ? 80 + i * 55 : 0}ms` }}
              className={`font-display text-4xl text-bone transition-all duration-500 ${
                open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href={`tel:${business.phoneIntl}`}
            onClick={() => setOpen(false)}
            className="mt-8 eyebrow text-gold"
          >
            Call {business.phoneDisplay}
          </a>
        </nav>
      </div>
    </>
  );
}
