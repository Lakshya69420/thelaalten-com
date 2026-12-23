import { breakingHeadlines } from "@/data/articles";

export function BreakingTicker() {
  const items = [...breakingHeadlines, ...breakingHeadlines];
  return (
    <div className="bg-breaking text-breaking-foreground overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 flex items-stretch">
        <div className="flex items-center gap-2 pr-4 py-2 font-bold text-xs uppercase tracking-wider whitespace-nowrap border-r border-white/20">
          <span className="pulse-dot" />
          Breaking
        </div>
        <div className="relative flex-1 overflow-hidden">
          <div className="ticker-track flex gap-12 whitespace-nowrap py-2 pl-6 text-sm font-medium">
            {items.map((h, i) => (
              <span key={i} className="inline-flex items-center gap-3">
                <span className="opacity-60">•</span>
                {h}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}