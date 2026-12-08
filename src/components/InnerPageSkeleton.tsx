export function InnerPageSkeleton() {
  return (
    <div
      className="min-h-screen bg-white"
      aria-busy="true"
      aria-live="polite"
      role="status"
    >
      {/* Full-Bleed Inner Page Banner Skeleton */}
      <section className="relative flex min-h-[290px] w-full items-center overflow-hidden bg-[#08172B] sm:min-h-[340px]">
        <div className="pointer-events-none absolute inset-0 animate-pulse bg-gradient-to-r from-[#08172B] via-[#133256] to-[#0B203A]" />
        <div className="souq-container relative z-10 w-full py-12 sm:py-16 md:py-20">
          {/* Breadcrumb Skeleton */}
          <div className="mb-5 flex items-center gap-2">
            <div className="h-3.5 w-16 animate-pulse rounded-md bg-white/15" />
            <div className="h-3.5 w-2 rounded bg-white/10" />
            <div className="h-3.5 w-28 animate-pulse rounded-md bg-white/20" />
          </div>

          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <div className="w-full max-w-3xl space-y-4">
              {/* Eyebrow */}
              <div className="h-3.5 w-40 animate-pulse rounded-md bg-[#ECCF91]/35" />
              {/* Main Heading (2 lines) */}
              <div className="h-9 w-11/12 max-w-xl animate-pulse rounded-xl bg-white/20 sm:h-11" />
              <div className="h-9 w-7/12 max-w-md animate-pulse rounded-xl bg-white/15 sm:h-11" />
              {/* Subheading */}
              <div className="space-y-2 pt-1">
                <div className="h-4 w-full max-w-2xl animate-pulse rounded-md bg-white/15" />
                <div className="h-4 w-4/5 max-w-xl animate-pulse rounded-md bg-white/12" />
              </div>
              {/* Quiet Meta Row */}
              <div className="flex items-center gap-3 pt-1">
                <div className="h-3 w-24 animate-pulse rounded bg-white/15" />
                <div className="h-3 w-20 animate-pulse rounded bg-white/15" />
                <div className="h-3 w-32 animate-pulse rounded bg-white/15" />
              </div>
            </div>

            {/* Right Search / Action Slot Skeleton */}
            <div className="w-full max-w-sm shrink-0">
              <div className="h-12 w-full animate-pulse rounded-xl border border-white/15 bg-white/10" />
            </div>
          </div>
        </div>
      </section>

      {/* Sub-Navigation Strip Skeleton */}
      <div className="border-b border-slate-200 bg-white">
        <div className="souq-container flex items-center gap-2.5 overflow-hidden py-3.5">
          {[112, 132, 96, 124, 140, 108].map((w, idx) => (
            <div
              key={idx}
              style={{ width: `${w}px` }}
              className={`h-8 shrink-0 animate-pulse rounded-lg ${
                idx === 0 ? "bg-[#0B1F35]/20" : "bg-slate-100"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Full Content Body Skeleton (Sidebar + Reading Cards Grid) */}
      <div className="souq-container py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[270px_1fr] lg:items-start">
          {/* Sidebar Skeleton */}
          <aside className="hidden space-y-3 rounded-2xl border border-slate-200 bg-white p-5 lg:block">
            <div className="h-4 w-28 animate-pulse rounded bg-slate-200" />
            <div className="space-y-2.5 pt-2">
              {[88, 76, 92, 68, 84, 72].map((pct, i) => (
                <div
                  key={i}
                  style={{ width: `${pct}%` }}
                  className="h-3.5 animate-pulse rounded bg-slate-100"
                />
              ))}
            </div>
          </aside>

          {/* Main Content Stream Skeleton */}
          <div className="space-y-6">
            {[0, 1, 2].map((card) => (
              <div
                key={card}
                className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7"
              >
                <div className="h-3 w-32 animate-pulse rounded bg-slate-200" />
                <div className="h-6 w-3/4 animate-pulse rounded-lg bg-slate-200" />
                <div className="space-y-2.5">
                  <div className="h-3.5 w-full animate-pulse rounded bg-slate-100" />
                  <div className="h-3.5 w-11/12 animate-pulse rounded bg-slate-100" />
                  <div className="h-3.5 w-4/5 animate-pulse rounded bg-slate-100" />
                </div>
                <div className="h-11 w-full max-w-xl animate-pulse rounded-xl bg-slate-50" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
