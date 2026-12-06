type Tone = "mist" | "gold" | "deep";

/** Quiet section atmosphere — no busy AI blobs/rings. */
export function SectionDecor({ tone = "mist", className = "" }: { tone?: Tone; className?: string }) {
  return (
    <div className={`section-decor section-decor-${tone} ${className}`} aria-hidden>
      <span className="section-wash" />
    </div>
  );
}
