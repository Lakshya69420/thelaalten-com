import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";
import { type Article, timeAgo } from "@/data/articles";

export function HeroCarousel({ items }: { items: Article[] }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % items.length), 6000);
    return () => clearInterval(id);
  }, [items.length]);

  const a = items[idx];
  if (!a) return null;

  return (
    <section className="relative">
      <Link to="/article/$slug" params={{ slug: a.slug }} className="block relative h-[60vh] min-h-[480px] max-h-[720px] overflow-hidden">
        <img key={a.slug} src={a.image} alt={a.title} width={1600} height={900} className="absolute inset-0 w-full h-full object-cover fade-up" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-4 sm:px-6 pb-12 sm:pb-16">
          <div key={a.slug + "-c"} className="max-w-3xl text-white fade-up">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1 bg-brand text-brand-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {a.isVideo && <Play className="h-3 w-3 fill-current" />} {a.category}
              </span>
              <span className="text-xs text-white/80">{timeAgo(a.publishedAt)}</span>
            </div>
            <h1 className="mt-4 font-serif text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.05]">{a.title}</h1>
            <p className="mt-4 text-base sm:text-lg text-white/85 max-w-2xl line-clamp-2">{a.excerpt}</p>
            <p className="mt-4 text-sm text-white/70">By <span className="font-semibold text-white">{a.author}</span> · {a.readMinutes} min read</p>
          </div>
        </div>
      </Link>
      <div className="absolute right-4 sm:right-8 bottom-12 sm:bottom-16 flex items-center gap-2 z-10">
        <button onClick={(e) => { e.preventDefault(); setIdx((i) => (i - 1 + items.length) % items.length); }} className="p-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur text-white" aria-label="Previous"><ChevronLeft className="h-5 w-5" /></button>
        <button onClick={(e) => { e.preventDefault(); setIdx((i) => (i + 1) % items.length); }} className="p-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur text-white" aria-label="Next"><ChevronRight className="h-5 w-5" /></button>
      </div>
      <div className="absolute left-1/2 -translate-x-1/2 bottom-4 flex gap-1.5 z-10">
        {items.map((_, i) => (
          <button key={i} onClick={() => setIdx(i)} className={`h-1 rounded-full transition-all ${i === idx ? "w-8 bg-white" : "w-3 bg-white/40"}`} aria-label={`Slide ${i + 1}`} />
        ))}
      </div>
    </section>
  );
}