"use client";

import { useState } from "react";
import { experiences, whatsappUrl } from "@/lib/business";

const groupSizes = ["1", "2", "3–4", "5–8", "9+"];

/**
 * No backend, no inbox to babysit: the form composes a tidy message and hands it
 * to WhatsApp, which is where this business already talks to its guests.
 */
export default function EnquiryForm() {
  const [name, setName] = useState("");
  const [trip, setTrip] = useState<string>(experiences[0].name);
  const [when, setWhen] = useState("");
  const [size, setSize] = useState("2");
  const [notes, setNotes] = useState("");

  const message = [
    `Hello Chris Adventures Jinja,`,
    ``,
    `My name is ${name || "—"} and I'd like to book "${trip}".`,
    `Dates: ${when || "still flexible"}`,
    `Group size: ${size}`,
    notes ? `Notes: ${notes}` : null,
    ``,
    `Sent from your website.`,
  ]
    .filter((l) => l !== null)
    .join("\n");

  const field =
    "w-full rounded-xl border border-forest/25 bg-bone/60 px-4 py-3 text-[0.95rem] text-forest placeholder:text-forest/40 focus:border-clay focus:bg-bone";

  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        window.open(whatsappUrl(message), "_blank", "noopener");
      }}
    >
      <div>
        <label htmlFor="q-name" className="eyebrow mb-1.5 block text-forest/60">
          Your name
        </label>
        <input
          id="q-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          autoComplete="name"
          placeholder="Amina Nakato"
          className={field}
        />
      </div>

      <div>
        <label htmlFor="q-trip" className="eyebrow mb-1.5 block text-forest/60">
          What interests you
        </label>
        <select
          id="q-trip"
          value={trip}
          onChange={(e) => setTrip(e.target.value)}
          className={field}
        >
          {experiences.map((x) => (
            <option key={x.name}>{x.name}</option>
          ))}
          <option>Something else — let&apos;s talk</option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="q-when" className="eyebrow mb-1.5 block text-forest/60">
            Dates
          </label>
          <input
            id="q-when"
            value={when}
            onChange={(e) => setWhen(e.target.value)}
            placeholder="Mid-October"
            className={field}
          />
        </div>
        <div>
          <label htmlFor="q-size" className="eyebrow mb-1.5 block text-forest/60">
            Travellers
          </label>
          <select
            id="q-size"
            value={size}
            onChange={(e) => setSize(e.target.value)}
            className={field}
          >
            {groupSizes.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="q-notes" className="eyebrow mb-1.5 block text-forest/60">
          Anything we should plan around
        </label>
        <textarea
          id="q-notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          placeholder="Step-free access, early flight, birding focus…"
          className={`${field} resize-none`}
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-xl bg-forest py-4 text-[0.95rem] font-semibold text-bone transition-colors hover:bg-clay"
      >
        Send it on WhatsApp
      </button>
      <p className="text-center text-xs text-forest/50">
        Opens WhatsApp with your message ready — nothing is stored on this site.
      </p>
    </form>
  );
}
