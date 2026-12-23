import { useState, useMemo } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search as SearchIcon } from "lucide-react";
import { ArticleCard } from "@/components/article-card";
import { articles, categories, type Category } from "@/data/articles";

export const Route = createFileRoute("/search")({
  head: () => ({
    meta: [
      { title: "Search — TheLaalten.com" },
      { name: "description", content: "Search TheLaalten.com for articles, video reports, authors and topics." },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<Category | "All">("All");
  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return articles.filter((a) => {
      if (cat !== "All" && a.category !== cat) return false;
      if (!needle) return true;
      return (
        a.title.toLowerCase().includes(needle) ||
        a.excerpt.toLowerCase().includes(needle) ||
        a.author.toLowerCase().includes(needle) ||
        a.tags.some((t) => t.toLowerCase().includes(needle))
      );
    });
  }, [q, cat]);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12">
      <h1 className="font-serif text-4xl sm:text-5xl font-bold">Search</h1>
      <p className="mt-2 text-muted-foreground">Find articles, video reports, authors and topics.</p>
      <div className="mt-8 relative">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search TheLaalten.com…" className="w-full pl-12 pr-4 py-4 text-lg rounded-2xl bg-card border border-border focus:outline-none focus:ring-2 focus:ring-brand" />
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {(["All", ...categories] as const).map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${cat === c ? "bg-brand text-brand-foreground" : "bg-muted text-foreground/70 hover:bg-accent"}`}>{c}</button>
        ))}
      </div>
      <p className="mt-8 text-sm text-muted-foreground">{results.length} {results.length === 1 ? "result" : "results"}</p>
      <div className="mt-4 space-y-5">
        {results.map((a) => (<ArticleCard key={a.slug} article={a} variant="horizontal" />))}
        {results.length === 0 && (<div className="rounded-2xl bg-card border border-border p-10 text-center text-muted-foreground">No results. Try a different keyword.</div>)}
      </div>
    </div>
  );
}
