import { createFileRoute, Link } from "@tanstack/react-router";
import { HeroCarousel } from "@/components/hero-carousel";
import { ArticleCard } from "@/components/article-card";
import { TrendingSidebar } from "@/components/trending-sidebar";
import { articles, categories, getFeatured } from "@/data/articles";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TheLaalten.com — Modern News, Video Journalism & In-Depth Reporting" },
      { name: "description", content: "Breaking news, video journalism and long-form reporting. Politics, world, business, sports, tech and more on TheLaalten.com." },
      { property: "og:title", content: "TheLaalten.com — Modern News & Video Journalism" },
      { property: "og:description", content: "Independent, video-first news and editorial reporting." },
    ],
  }),
  component: Index,
});

function Index() {
  const featured = getFeatured();
  const latest = articles;

  return (
    <div>
      <HeroCarousel items={featured} />

      {/* Sticky category strip */}
      <div className="glass border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 overflow-x-auto">
          <nav className="flex gap-1 py-2 text-sm">
            {categories.map((c) => (
              <Link
                key={c}
                to="/category/$cat"
                params={{ cat: c.toLowerCase() }}
                className="px-3 py-1.5 rounded-full whitespace-nowrap text-foreground/70 hover:bg-muted hover:text-foreground transition-colors font-medium"
              >
                {c}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 lg:py-14 grid lg:grid-cols-[1fr_320px] gap-10 lg:gap-14">
        <div className="space-y-12">
          {/* Top stories grid */}
          <section>
            <SectionHeader eyebrow="Top stories" title="Today on TheLaalten.com" />
            <div className="grid sm:grid-cols-2 gap-6">
              {latest.slice(0, 4).map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          </section>

          {/* Video section */}
          <section className="bg-card rounded-3xl p-6 sm:p-8 border border-border">
            <SectionHeader eyebrow="Video" title="Watch the latest" />
            <div className="space-y-5">
              {latest.filter((a) => a.isVideo).slice(0, 3).map((a) => (
                <ArticleCard key={a.slug} article={a} variant="horizontal" />
              ))}
            </div>
          </section>

          {/* Latest feed */}
          <section>
            <SectionHeader eyebrow="Latest" title="Fresh from the newsroom" />
            <div className="space-y-5">
              {latest.slice(4).map((a) => (
                <ArticleCard key={a.slug} article={a} variant="horizontal" />
              ))}
            </div>
            <div className="mt-8 text-center">
              <button className="px-6 py-3 text-sm font-semibold rounded-full border border-border hover:bg-muted transition">
                Load more stories
              </button>
            </div>
          </section>
        </div>

        <div className="lg:sticky lg:top-32 lg:self-start">
          <TrendingSidebar />
        </div>
      </div>
    </div>
  );
}

function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4 border-b border-border pb-3">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">{eyebrow}</p>
        <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold">{title}</h2>
      </div>
    </div>
  );
}
