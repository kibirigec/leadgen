"use client";

import { useEffect, useState } from "react";
import { business, whatsappUrl } from "@/lib/business";

/**
 * Thumb-reach action bar. Appears once the hero is behind you, and gets out of
 * the way again at the footer so it never covers the address.
 */
export default function StickyBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const atEnd = y + window.innerHeight > document.body.scrollHeight - 260;
      setShow(y > window.innerHeight * 0.9 && !atEnd);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] transition-all duration-500 md:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <div className="flex items-stretch gap-2 rounded-2xl border border-bone/15 bg-night/90 p-2 shadow-2xl backdrop-blur-md">
        <a
          href={`tel:${business.phoneIntl}`}
          className="flex-1 rounded-xl border border-bone/20 py-3 text-center text-sm font-semibold text-bone"
        >
          Call
        </a>
        <a
          href={whatsappUrl(
            `Hello Chris Adventures Jinja — I found you online and I'd like to ask about planning a trip from Jinja.`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-[1.4] rounded-xl bg-gold py-3 text-center text-sm font-semibold text-night"
        >
          Message on WhatsApp
        </a>
      </div>
    </div>
  );
}
