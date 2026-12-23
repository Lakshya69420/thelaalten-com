import { Link } from "@tanstack/react-router";
import { Play, Clock } from "lucide-react";
import { type Article, timeAgo } from "@/data/articles";

interface Props {
  article: Article;
  variant?: "default" | "compact" | "horizontal";
}

export function ArticleCard({ article, variant = "default" }: Props) {
  if (variant === "compact") {
    return (
      <Link to="/article/$slug" params={{ slug: article.slug }} className="group flex gap-3 items-start">
        <div className="relative w-24 h-20 flex-shrink-0 overflow-hidden rounded-md bg-muted">
          <img src={article.image} alt={article.title} loading="lazy" className="w-full h-full object-cover img-zoom" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-wider text-brand">{article.category}</p>
          <h4 className="mt-1 text-sm font-semibold leading-snug line-clamp-2 group-hover:text-brand transition-colors">{article.title}</h4>
          <p className="mt-1 text-xs text-muted-foreground">{timeAgo(article.publishedAt)}</p>
        </div>
      </Link>
    );
  }

  if (variant === "horizontal") {
    return (
      <Link
        to="/article/$slug"
        params={{ slug: article.slug }}
        className="group grid grid-cols-1 sm:grid-cols-[1fr_1.4fr] gap-5 items-center hover-lift bg-card rounded-2xl p-3 sm:p-4"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted">
          <img src={article.image} alt={article.title} loading="lazy" className="w-full h-full object-cover img-zoom" />
          {article.isVideo && (
            <span className="absolute top-3 left-3 inline-flex items-center gap-1 bg-black/70 text-white text-xs font-bold px-2 py-1 rounded-full">
              <Play className="h-3 w-3 fill-white" /> VIDEO
            </span>
          )}
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand">{article.category}</p>
          <h3 className="mt-2 font-serif text-xl sm:text-2xl font-bold leading-tight group-hover:text-brand transition-colors">{article.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{article.excerpt}</p>
          <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="font-medium text-foreground/70">{article.author}</span>
            <span>•</span>
            <span>{timeAgo(article.publishedAt)}</span>
            <span>•</span>
            <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {article.readMinutes} min</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to="/article/$slug" params={{ slug: article.slug }} className="group flex flex-col hover-lift bg-card rounded-2xl overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <img src={article.image} alt={article.title} loading="lazy" className="w-full h-full object-cover img-zoom" />
        {article.isVideo && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 bg-black/70 text-white text-xs font-bold px-2 py-1 rounded-full">
            <Play className="h-3 w-3 fill-white" /> VIDEO
          </span>
        )}
      </div>
      <div className="p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-brand">{article.category}</p>
        <h3 className="mt-2 font-serif text-lg font-bold leading-snug group-hover:text-brand transition-colors line-clamp-2">{article.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{article.excerpt}</p>
        <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
          <span className="font-medium text-foreground/70">{article.author}</span>
          <span>•</span>
          <span>{timeAgo(article.publishedAt)}</span>
        </div>
      </div>
    </Link>
  );
}