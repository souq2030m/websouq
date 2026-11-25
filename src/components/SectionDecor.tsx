type Tone = "mist" | "gold" | "deep";

export function SectionDecor({ tone = "mist", className = "" }: { tone?: Tone; className?: string }) {
  return (
    <div className={`section-decor section-decor-${tone} ${className}`} aria-hidden>
      <span className="section-blob section-blob-a" />
      <span className="section-blob section-blob-b" />
      <span className="section-ring section-ring-a" />
      <span className="section-ring section-ring-b" />
      <span className="section-grid-fade" />
    </div>
  );
}
