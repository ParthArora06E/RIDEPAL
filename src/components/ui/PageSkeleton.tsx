export function PageSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading page content"
      className="min-h-screen bg-[#F6F1E7] text-[#14301F]"
    >
      {/* Hero Skeleton */}
      <div className="min-h-[56svh] bg-[#14301F] px-6 pb-20 pt-36 lg:px-10">
        <div className="mx-auto max-w-7xl animate-pulse space-y-5">
          <div className="h-3 w-40 rounded-full bg-[#F6F1E7]/15" />
          <div className="h-7 w-44 rounded-full bg-[#B08D57]/25" />
          <div className="h-14 w-3/4 max-w-2xl rounded-2xl bg-[#F6F1E7]/15" />
          <div className="h-5 w-1/2 max-w-lg rounded-lg bg-[#F6F1E7]/10" />
        </div>
      </div>

      {/* Content Grid Skeleton */}
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
        <div className="grid animate-pulse gap-7 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="overflow-hidden rounded-2xl border border-[#14301F]/10 bg-white p-4"
            >
              <div className="h-64 w-full rounded-xl bg-[#EDE4D3]" />
              <div className="mt-4 space-y-3 p-2">
                <div className="h-3 w-24 rounded bg-[#EDE4D3]" />
                <div className="h-7 w-3/4 rounded bg-[#EDE4D3]" />
                <div className="h-4 w-full rounded bg-[#EDE4D3]/75" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
