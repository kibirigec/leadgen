/** A simple ridgeline mark for Gabagambi Adventures. */
export default function Mark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden fill="none">
      <circle cx="24" cy="24" r="22.5" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
      <path
        d="M8 31.5 17 17l6.5 9.5L28.5 19 40 31.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9 36h30M14 40h20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.55" />
      <circle cx="30.5" cy="13" r="2.5" fill="currentColor" />
    </svg>
  );
}
