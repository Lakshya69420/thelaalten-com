import { Link } from "@tanstack/react-router";
import { Flame } from "lucide-react";
import { getTrending, timeAgo } from "@/data/articles";

export function TrendingSidebar() {
  const trending = getTrending(5);
  return (
    <aside className="space-y-8">
      <div className="bg-card rounded-2xl p-5 border border-border">
        <div className="flex items-center gap-2 mb-4">
          <Flame className="h-4 w-4 text-brand" />
          <h3 className="text-sm font-bold uppercase tracking-wider">Trending Now</h3>
        </div>
        <ol className="space-y-4">
          {trending.map((a, i) => (
            <li key={a.slug} className="flex gap-3 items-start">
              <span className="font-serif text-3xl font-black leading-none text-brand/30 w-8">{String(i + 1).padStart(2, "0")}</span>
              <Link to="/article/$slug" params={{ slug: a.slug }} className="group flex-1 min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{a.category}</p>
                <h4 className="mt-0.5 text-sm font-semibold leading-snug line-clamp-2 group-hover:text-brand transition-colors">{a.title}</h4>
                <p className="mt-1 text-xs text-muted-foreground">{timeAgo(a.publishedAt)}</p>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </aside>
  );
}