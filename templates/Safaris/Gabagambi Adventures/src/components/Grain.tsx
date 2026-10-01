/** Full-bleed film grain. Purely decorative, never intercepts taps. */
export default function Grain() {
  return (
    <div
      aria-hidden
      className="grain-layer pointer-events-none fixed inset-0 z-50 opacity-[0.16]"
    />
  );
}
