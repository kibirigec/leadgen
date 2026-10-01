import Image from "next/image";
import Grain from "@/components/Grain";
import Mark from "@/components/Mark";
import PhotoStrip from "@/components/PhotoStrip";
import Reveal from "@/components/Reveal";
import SiteHeader from "@/components/SiteHeader";
import StickyBar from "@/components/StickyBar";
import EnquiryForm from "@/components/EnquiryForm";
import {
  accessibility,
  activities,
  business,
  directionsUrl,
  experiences,
  gallery,
  goodToKnow,
  mapEmbedUrl,
  reviews,
  whatsappUrl,
} from "@/lib/business";

const marquee = [
  "Jinja, Uganda",
  "Trips shaped around you",
  "Direct local contact",
  "Safari & adventure planning",
  "East Africa, your way",
];

export default function Home() {
  return (
    <>
      <Grain />
      <SiteHeader />
      <StickyBar />

      <main id="top">
        {/* ─────────────────────────  HERO  ───────────────────────── */}
        <section className="relative min-h-[100svh] overflow-hidden">
          <Image
            src="/photos/kazinga-elephants-portrait.jpg"
            alt="Elephants gathered beside water in Uganda"
            fill
            priority
            sizes="100vw"
            className="scale-105 object-cover object-[62%_center] md:object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-night/75 via-night/25 to-night" />
          <div className="absolute inset-0 bg-gradient-to-r from-night/70 to-transparent md:from-night/80 md:via-night/20" />

          <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pt-28 pb-14 md:px-8 md:pb-20">
            <Reveal>
              <p className="eyebrow flex items-center gap-3 text-gold">
                <span className="h-px w-8 bg-gold/60" />
                Jinja · Uganda · Your next adventure starts here
              </p>
            </Reveal>

            <Reveal delay={120}>
              <h1 className="mt-5 max-w-[15ch] font-display text-[clamp(2.9rem,12vw,6.5rem)] leading-[0.92] font-light tracking-[-0.02em] text-bone">
                Find your
                <span className="block italic text-gold">kind of thrill.</span>
                Meet the Nile
                <span className="block">in Bujagali.</span>
              </h1>
            </Reveal>

            <Reveal delay={240}>
              <p className="mt-7 max-w-md text-[1.02rem] leading-relaxed text-bone/75">
                Chris Adventures Jinja is an adventure tourism provider based in
                Bujagali, offering adrenaline-filled and recreational activities along
                the River Nile.
              </p>
            </Reveal>

            <Reveal delay={340}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#experiences"
                  className="rounded-full bg-bone px-7 py-4 text-center text-sm font-semibold text-night transition-colors hover:bg-gold"
                >
                  Explore the possibilities
                </a>
                <a
                  href={`tel:${business.phoneIntl}`}
                  className="rounded-full border border-bone/25 px-7 py-4 text-center text-sm font-semibold text-bone transition-colors hover:border-bone/60"
                >
                  {business.phoneDisplay}
                </a>
              </div>
            </Reveal>

            <Reveal delay={420}>
              <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-bone/15 pt-6">
                {[
                  ["Jinja", "our starting point"],
                  ["Direct", "talk to the team"],
                  ["Uganda", "made for your pace"],
                ].map(([big, small]) => (
                  <div key={small}>
                    <dt className="font-display text-2xl text-bone md:text-3xl">{big}</dt>
                    <dd className="mt-1 text-[0.68rem] leading-snug text-sage">{small}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        {/* ─────────────────────────  MARQUEE  ───────────────────────── */}
        <div className="overflow-hidden border-y border-bone/10 bg-forest py-3.5">
          <div className="marquee-track flex w-max gap-8 whitespace-nowrap">
            {[...marquee, ...marquee].map((m, i) => (
              <span key={i} className="eyebrow flex items-center gap-8 text-sage">
                {m}
                <span className="h-1 w-1 rounded-full bg-clay" />
              </span>
            ))}
          </div>
        </div>

        {/* ─────────────────────────  STATEMENT  ───────────────────────── */}
        <section className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-36">
          <div className="grid gap-12 md:grid-cols-12">
            <Reveal className="md:col-span-4">
              <p className="eyebrow text-clay">Who you&apos;re booking with</p>
            </Reveal>
            <div className="md:col-span-8">
              <Reveal>
                <p className="font-display text-[clamp(1.55rem,5.2vw,2.6rem)] leading-[1.22] font-light text-bone">
                  Jinja is where the adventure starts. Chris Adventures Jinja brings
                  together the rush of the rapids, the height of the canopy, scenic
                  tracks, and slow days on the River Nile.
                </p>
              </Reveal>
              <Reveal delay={140}>
                <p className="mt-7 max-w-xl leading-relaxed text-bone/60">
                  Come for one activity or build a full day around the river. Tell the
                  team what kind of experience you want and they can help you choose
                  between high-energy, scenic, and relaxed ways to explore Bujagali.
                </p>
              </Reveal>

              <Reveal delay={220}>
                <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                  {goodToKnow.map((g) => (
                    <li key={g.k} className="border-t border-bone/15 pt-4">
                      <h3 className="font-display text-lg text-gold">{g.k}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-bone/55">{g.v}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ─────────────────────────  EXPERIENCES  ───────────────────────── */}
        <section id="experiences" className="scroll-mt-16 bg-forest py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <Reveal>
              <p className="eyebrow text-clay">The ledger</p>
              <h2 className="mt-4 max-w-[18ch] font-display text-[clamp(2.1rem,8vw,3.6rem)] leading-[1.03] font-light text-bone">
                Start on the Nile.
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-bone/55">
                Choose a river activity, then add height, speed, wheels, or a slower
                cruise. Contact the team for availability and a quote.
              </p>
            </Reveal>

            <ol className="mt-14 space-y-px">
              {experiences.map((x, i) => (
                <Reveal key={x.n} delay={i * 90}>
                  <li className="group relative overflow-hidden border-t border-bone/15 last:border-b">
                    {/* Photograph slides in behind the row on hover (desktop only) */}
                    <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 md:group-hover:opacity-100">
                      <Image
                        src={x.photo}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 0px, 1100px"
                        className="scale-105 object-cover"
                      />
                      <div className="absolute inset-0 bg-forest/78" />
                    </div>

                    <div className="relative grid min-w-0 gap-5 py-9 md:grid-cols-12 md:items-baseline md:gap-8">
                      <span className="font-display text-sm text-clay md:col-span-1">{x.n}</span>

                      <div className="min-w-0 md:col-span-5">
                        <h3 className="font-display text-[1.65rem] leading-tight text-bone md:text-[2rem]">
                          {x.name}
                        </h3>
                        <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.7rem] tracking-wider text-sage uppercase">
                          {x.duration && <span>{x.duration}</span>}
                          {x.duration && x.note && (
                            <span className="h-1 w-1 rounded-full bg-sage/50" />
                          )}
                          {x.note && <span>{x.note}</span>}
                        </p>
                      </div>

                      <div className="min-w-0 md:col-span-4">
                        <p className="text-sm leading-relaxed text-bone/60">{x.blurb}</p>

                        {/* Our own photographs of the boat / the vehicles. */}
                        {x.photos && <PhotoStrip photos={x.photos} label={x.name} />}

                        {/* Fixed departures — each pill asks about that slot by name. */}
                        {x.schedule && (
                          <div className="mt-4">
                            <p className="eyebrow text-bone/35">Departures</p>
                            <ul className="mt-2.5 flex w-full flex-wrap gap-2">
                              {x.schedule.map((slot) => (
                                <li key={slot.time}>
                                  <a
                                    href={whatsappUrl(
                                      `Hello Chris Adventures Jinja — I'd like to ask about the ${slot.time} ${x.name}.`,
                                    )}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-baseline gap-1.5 rounded-full border border-bone/20 px-3 py-1.5 text-[0.72rem] whitespace-nowrap text-bone/75 transition-colors hover:border-gold hover:text-gold"
                                  >
                                    {slot.time}
                                    {slot.label && (
                                      <span className="text-[0.6rem] tracking-wider text-gold uppercase">
                                        {slot.label}
                                      </span>
                                    )}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      <div className="min-w-0 md:col-span-2 md:text-right">
                        <p className="font-display text-xl text-gold">{x.price}</p>
                        <a
                          href={whatsappUrl(
                            `Hello Chris Adventures Jinja — I'd like to ask about "${x.name}".`,
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-block text-[0.72rem] tracking-wider text-bone/50 uppercase underline underline-offset-4 transition-colors hover:text-bone"
                        >
                          Ask about it
                        </a>
                      </div>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ─────────────────────────  ACTIVITIES  ───────────────────────── */}
        <section id="activities" className="scroll-mt-16 py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <Reveal>
              <p className="eyebrow text-clay">Also arranged</p>
              <h2 className="mt-4 max-w-[20ch] font-display text-[clamp(2.1rem,8vw,3.6rem)] leading-[1.03] font-light text-bone">
                Everything else we can put together.
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-bone/55">
                Beyond the rapids, Bujagali has plenty of ways to spend a day outdoors.
                Pick the experience that fits your group and your pace.
              </p>
            </Reveal>

            <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-bone/12 sm:grid-cols-2 lg:grid-cols-3">
              {activities.map((a, i) => (
                <Reveal key={a.n} delay={(i % 3) * 70}>
                  <li className="group relative h-full overflow-hidden bg-forest/60 p-6 transition-colors hover:bg-forest">
                    <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
                      <Image
                        src={a.photo}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 100vw, 380px"
                        className="scale-105 object-cover"
                      />
                      <div className="absolute inset-0 bg-forest/82" />
                    </div>

                    <div className="relative">
                      <span className="font-display text-xs text-clay">{a.n}</span>
                      <h3 className="mt-3 font-display text-[1.3rem] leading-tight text-bone">
                        {a.name}
                      </h3>
                      <p className="mt-1.5 text-[0.68rem] tracking-wider text-sage uppercase">
                        {a.meta}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-bone/55">{a.blurb}</p>
                      <a
                        href={whatsappUrl(
                          `Hello Chris Adventures Jinja — I'd like to ask about ${a.name}.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-block text-[0.7rem] tracking-wider text-gold uppercase underline underline-offset-4 transition-colors hover:text-bone"
                      >
                        Get a quote
                      </a>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* ─────────────────────────  GALLERY  ───────────────────────── */}
        <section id="field" className="scroll-mt-16 py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <Reveal>
              <p className="eyebrow text-clay">From the field</p>
              <h2 className="mt-4 max-w-[16ch] font-display text-[clamp(2.1rem,8vw,3.6rem)] leading-[1.03] font-light text-bone">
                The river is the backdrop.
              </h2>
            </Reveal>
          </div>

          {/* Mobile: a roll of film you swipe. Desktop: a staggered mosaic. */}
          <Reveal delay={120}>
            <div className="no-bar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-auto md:grid md:max-w-6xl md:grid-cols-3 md:gap-5 md:overflow-visible md:px-8">
              {gallery.map((g, i) => (
                <figure
                  key={g.src + i}
                  className={`relative w-[82vw] shrink-0 snap-center overflow-hidden rounded-2xl md:w-auto ${
                    g.span === "wide" ? "md:col-span-2" : ""
                  } ${i % 3 === 1 ? "md:mt-10" : ""}`}
                >
                  <div className={g.span === "tall" ? "aspect-[3/4]" : "aspect-[4/3] md:aspect-[16/9]"}>
                    <Image
                      src={g.src}
                      alt={g.alt}
                      fill
                      sizes="(max-width: 768px) 82vw, 700px"
                      className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] hover:scale-[1.04]"
                    />
                  </div>
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/90 to-transparent px-4 pt-12 pb-4 text-[0.78rem] text-bone/85">
                    {g.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Reveal>

          <p className="mx-auto mt-6 max-w-6xl px-5 text-[0.7rem] text-sage md:px-8">
          A visual starting point for planning your Bujagali adventure.
          </p>
        </section>

        {/* ─────────────────────────  GUESTS  ───────────────────────── */}
        <section id="guests" className="scroll-mt-16 bg-forest py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <div className="grid gap-12 md:grid-cols-12">
              <Reveal className="md:col-span-4">
                <p className="eyebrow text-clay">Your trip, your pace</p>
                <h2 className="mt-5 max-w-[10ch] font-display text-5xl leading-none text-bone">
                  Start with a conversation.
                </h2>
                <a
                  href={business.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-block text-[0.72rem] tracking-wider text-bone/50 uppercase underline underline-offset-4 hover:text-bone"
                >
                  Find us on Google Maps
                </a>
              </Reveal>

              <div className="space-y-10 md:col-span-8">
                {reviews.map((r, i) => (
                  <Reveal key={r.author} delay={i * 100}>
                    <blockquote className="border-l border-clay/50 pl-6">
                      <p className="font-display text-[1.15rem] leading-[1.5] font-light text-bone/90 md:text-[1.35rem]">
                        {r.summary}
                      </p>
                      <footer className="mt-3 text-[0.72rem] tracking-wider text-sage uppercase">
                        {r.author} · {r.meta}
                      </footer>
                    </blockquote>
                  </Reveal>
                ))}
                <Reveal delay={340}>
                  <p className="text-xs leading-relaxed text-bone/35">
                    A few possible ways to spend your days in Uganda. Tell us what you
                    want to see and we&apos;ll help shape the route.
                  </p>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────────────────────  ACCESS  ───────────────────────── */}
        <section className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
          <div className="grid gap-10 md:grid-cols-12 md:gap-16">
            <Reveal className="md:col-span-5">
              <p className="eyebrow text-clay">Choose your kind of day</p>
              <h2 className="mt-4 font-display text-[clamp(2rem,7vw,3.2rem)] leading-[1.05] font-light text-bone">
                A safari you can actually reach.
              </h2>
              <p className="mt-5 leading-relaxed text-bone/60">
                Tell us what matters to your group when you call — the route should fit
                your pace, your interests, and the people travelling with you.
              </p>
            </Reveal>

            <Reveal delay={140} className="md:col-span-7">
              <ul className="grid gap-3 sm:grid-cols-2">
                {accessibility.map((a) => (
                  <li
                    key={a}
                    className="flex items-start gap-3 rounded-xl border border-bone/12 bg-forest/50 p-4"
                  >
                    <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden>
                      <path
                        d="m4 12.5 5 5 11-11"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="text-sm leading-snug text-bone/80">{a}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-xl border border-clay/30 bg-clay/10 p-5">
                <p className="text-sm leading-relaxed text-bone/70">
                  <span className="font-semibold text-gold">Planning:</span> share your
                  dates, group size, and interests and we will start shaping the route.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ─────────────────────────  VISIT  ───────────────────────── */}
        <section id="visit" className="relative scroll-mt-16 bg-paper pt-16 text-forest md:pt-24">
          <div aria-hidden className="torn-edge absolute inset-x-0 -top-7 h-7 bg-paper" />
          <div className="mx-auto max-w-6xl px-5 pb-24 md:px-8 md:pb-32">
            <div className="grid gap-14 md:grid-cols-12 md:gap-16">
              <Reveal className="md:col-span-5">
                <p className="eyebrow text-clay">Find us</p>
                <h2 className="mt-4 font-display text-[clamp(2.1rem,7.5vw,3.4rem)] leading-[1.02] font-light">
                  Jinja, the starting point for your adventure.
                </h2>

                <dl className="mt-9 space-y-6">
                  {[
                    ["Location", `${business.street}, ${business.city}, ${business.country}`],
                    ["Area", business.plusCode],
                    ["Hours", business.hours],
                    ["Phone", business.phoneDisplay],
                    ["Also on WhatsApp", business.alternatePhoneDisplay],
                  ].map(([k, v]) => (
                    <div key={k} className="border-t border-forest/15 pt-3">
                      <dt className="eyebrow text-forest/45">{k}</dt>
                      <dd className="mt-1 font-display text-lg">
                        {k === "Phone" ? (
                          <a href={`tel:${business.phoneIntl}`} className="underline underline-offset-4">
                            {v}
                          </a>
                        ) : k === "Also on WhatsApp" ? (
                          <a href={`tel:${business.alternatePhoneIntl}`} className="underline underline-offset-4">
                            {v}
                          </a>
                        ) : (
                          v
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>

                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-bone transition-colors hover:bg-clay"
                >
                  Open directions
                  <span aria-hidden>↗</span>
                </a>

                {/* The frame sits on a styled plate, so a blocked embed still reads
                    as a designed panel rather than a broken box. */}
                <div className="relative mt-8 h-56 overflow-hidden rounded-2xl border border-forest/15 bg-forest">
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-bone/70">
                    <Mark className="h-7 w-7 text-gold" />
                    <p className="text-xs tracking-wider uppercase">{business.plusCode}</p>
                  </div>
                  <iframe
                    title={`Map showing ${business.name} in Jinja`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 h-full w-full"
                    src={mapEmbedUrl}
                  />
                </div>
              </Reveal>

              <Reveal delay={140} className="md:col-span-7">
                <div className="rounded-3xl border border-forest/15 bg-bone/70 p-6 md:p-9">
                  <h3 className="font-display text-2xl">Tell us what you&apos;re after</h3>
                  <p className="mt-2 mb-7 text-sm leading-relaxed text-forest/60">
                    One message, straight to the people who run the trips. No forms
                    disappearing into an inbox nobody reads.
                  </p>
                  <EnquiryForm />
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* ─────────────────────────  FOOTER  ───────────────────────── */}
      <footer className="border-t border-bone/10 bg-night">
        <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
          <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <div>
              <Mark className="h-10 w-10 text-gold" />
              <p className="mt-5 font-display text-3xl leading-tight text-bone md:text-4xl">
                {business.name}
              </p>
              <p className="mt-2 max-w-sm text-sm text-sage">
                {business.legalName} · {business.category} · {business.street},{" "}
                {business.city}
              </p>
            </div>
            <div className="flex flex-col gap-3 md:items-end">
              <a
                href={`tel:${business.phoneIntl}`}
                className="font-display text-2xl text-gold underline underline-offset-4"
              >
                {business.phoneDisplay}
              </a>
              <a
                href={whatsappUrl("Hello Chris Adventures Jinja —")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-bone/60 hover:text-bone"
              >
                WhatsApp
              </a>
              <a
                href={business.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-bone/60 hover:text-bone"
              >
                Find us on Maps
              </a>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-3 border-t border-bone/10 pt-6 text-[0.7rem] text-bone/35 sm:flex-row sm:justify-between">
            <p>© {new Date().getFullYear()} {business.legalName}. All rights reserved.</p>
            <p>{business.hours} · {business.plusCode}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
