import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Bookmark, Clock, Heart, MessageCircle, Play, Share2 } from "lucide-react";
import { ArticleCard } from "@/components/article-card";
import { TrendingSidebar } from "@/components/trending-sidebar";
import { getArticleBySlug, getRelated, timeAgo } from "@/data/articles";

export const Route = createFileRoute("/article/$slug")({
  loader: ({ params }) => {
    const article = getArticleBySlug(params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => {
    const a = loaderData?.article;
    if (!a) return {};
    return {
      meta: [
        { title: `${a.title} — TheLaalten.com` },
        { name: "description", content: a.excerpt },
        { property: "og:title", content: a.title },
        { property: "og:description", content: a.excerpt },
        { property: "og:image", content: a.image },
        { property: "og:type", content: "article" },
        { name: "twitter:image", content: a.image },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-6 py-24 text-center">
      <h1 className="font-serif text-4xl font-bold">Story not found</h1>
      <p className="mt-3 text-muted-foreground">This article may have been moved or unpublished.</p>
      <Link to="/" className="inline-block mt-6 px-5 py-2.5 rounded-full bg-brand text-brand-foreground font-semibold">Back home</Link>
    </div>
  ),
  component: ArticlePage,
});

function ArticlePage() {
  const { article } = Route.useLoaderData();
  const related = getRelated(article.slug, article.category);

  return (
    <article>
      <header className="relative">
        <div className="relative h-[55vh] min-h-[420px] max-h-[640px] overflow-hidden">
          <img src={article.image} alt={article.title} width={1600} height={900} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-4xl px-4 sm:px-6 pb-10 sm:pb-14 text-white">
            <Link to="/category/$cat" params={{ cat: article.category.toLowerCase() }} className="inline-flex items-center gap-1 bg-brand text-brand-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              {article.isVideo && <Play className="h-3 w-3 fill-current" />} {article.category}
            </Link>
            <h1 className="mt-4 font-serif text-3xl sm:text-5xl font-bold leading-[1.05] max-w-3xl">{article.title}</h1>
            <p className="mt-4 text-base sm:text-lg text-white/85 max-w-2xl">{article.excerpt}</p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 grid lg:grid-cols-[1fr_320px] gap-12">
        <div>
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-brand mb-6">
            <ArrowLeft className="h-4 w-4" /> Back to homepage
          </Link>

          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-full bg-gradient-to-br from-brand to-[oklch(0.4_0.18_25)] grid place-items-center text-brand-foreground font-bold">
                {article.author.split(" ").map((n) => n[0]).slice(0, 2).join("")}
              </div>
              <div>
                <p className="text-sm font-semibold">{article.author}</p>
                <p className="text-xs text-muted-foreground">{article.authorRole} · {timeAgo(article.publishedAt)} · <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{article.readMinutes} min read</span></p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <IconBtn label="Like"><Heart className="h-4 w-4" /></IconBtn>
              <IconBtn label="Bookmark"><Bookmark className="h-4 w-4" /></IconBtn>
              <IconBtn label="Share"><Share2 className="h-4 w-4" /></IconBtn>
            </div>
          </div>

          {article.isVideo && (
            <div className="mt-8 aspect-video rounded-2xl bg-card border border-border flex items-center justify-center relative overflow-hidden group cursor-pointer">
              <img src={article.image} alt="" className="absolute inset-0 w-full h-full object-cover opacity-50" />
              <div className="relative z-10 flex flex-col items-center gap-3 text-foreground">
                <div className="h-16 w-16 rounded-full bg-brand text-brand-foreground grid place-items-center group-hover:scale-110 transition-transform">
                  <Play className="h-7 w-7 fill-current ml-1" />
                </div>
                <p className="text-sm font-semibold">Watch the report</p>
              </div>
            </div>
          )}

          <div className="prose prose-lg max-w-none mt-8 space-y-6 font-serif text-lg leading-[1.75] text-foreground/90">
            {article.body.map((p, i) => (
              <p key={i} className={i === 0 ? "first-letter:font-serif first-letter:text-6xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:leading-[0.9] first-letter:text-brand" : ""}>{p}</p>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
            {article.tags.map((t) => (
              <span key={t} className="px-3 py-1 text-xs font-semibold rounded-full bg-muted text-muted-foreground">#{t}</span>
            ))}
          </div>

          <section className="mt-12 bg-card rounded-2xl border border-border p-6">
            <h3 className="font-serif text-xl font-bold flex items-center gap-2"><MessageCircle className="h-5 w-5" /> Join the conversation</h3>
            <textarea placeholder="Share your perspective…" className="mt-4 w-full min-h-[100px] p-3 rounded-md bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-brand" />
            <div className="mt-3 flex justify-end">
              <button className="px-5 py-2 text-sm font-semibold rounded-md bg-brand text-brand-foreground hover:opacity-90">Post comment</button>
            </div>
          </section>

          {related.length > 0 && (
            <section className="mt-12">
              <h3 className="font-serif text-2xl font-bold mb-5">Related stories</h3>
              <div className="grid sm:grid-cols-3 gap-5">
                {related.map((a) => (<ArticleCard key={a.slug} article={a} />))}
              </div>
            </section>
          )}
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <TrendingSidebar />
        </div>
      </div>
    </article>
  );
}

function IconBtn({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <button aria-label={label} className="p-2 rounded-full hover:bg-muted text-foreground/70 hover:text-brand transition-colors">
      {children}
    </button>
  );
}
