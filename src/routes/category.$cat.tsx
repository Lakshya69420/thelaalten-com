import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArticleCard } from "@/components/article-card";
import { TrendingSidebar } from "@/components/trending-sidebar";
import { categories, getByCategory, type Category } from "@/data/articles";

export const Route = createFileRoute("/category/$cat")({
  loader: ({ params }) => {
    const match = categories.find((c) => c.toLowerCase() === params.cat.toLowerCase());
    if (!match) throw notFound();
    return { category: match as Category };
  },
  head: ({ loaderData }) => {
    const c = loaderData?.category;
    if (!c) return {};
    return {
      meta: [
        { title: `${c} News — TheLaalten.com` },
        { name: "description", content: `Latest ${c.toLowerCase()} news, analysis and video reports from TheLaalten.com.` },
        { property: "og:title", content: `${c} News — TheLaalten.com` },
        { property: "og:description", content: `Latest ${c.toLowerCase()} coverage on TheLaalten.com` },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-6 py-24 text-center">
      <h1 className="font-serif text-4xl font-bold">Section not found</h1>
      <Link to="/" className="inline-block mt-6 px-5 py-2.5 rounded-full bg-brand text-brand-foreground font-semibold">Back home</Link>
    </div>
  ),
  component: CategoryPage,
});

function CategoryPage() {
  const { category } = Route.useLoaderData();
  const items = getByCategory(category);
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 lg:py-14">
      <header className="mb-10">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand">Section</p>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-bold">{category}</h1>
        <p className="mt-3 text-muted-foreground max-w-2xl">Reporting, analysis and video coverage on {category.toLowerCase()} from the TheLaalten.com newsroom.</p>
      </header>
      <div className="grid lg:grid-cols-[1fr_320px] gap-10 lg:gap-14">
        <div>
          {items.length === 0 ? (
            <div className="rounded-2xl bg-card border border-border p-10 text-center"><p className="text-muted-foreground">No stories in this section yet.</p></div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-6">{items.map((a) => (<ArticleCard key={a.slug} article={a} />))}</div>
          )}
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <TrendingSidebar />
        </div>
      </div>
    </div>
  );
}
