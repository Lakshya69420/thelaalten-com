import { Link } from "@tanstack/react-router";
import { categories } from "@/data/articles";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl font-black text-brand">TheLaalten.com</p>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">
            Independent news, video journalism and long-form reporting from Nepal and beyond.
          </p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-foreground">Sections</p>
          <ul className="mt-3 space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c}>
                <Link
                  to="/category/$cat"
                  params={{ cat: c.toLowerCase() }}
                  className="text-muted-foreground hover:text-brand transition-colors"
                >
                  {c}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-foreground">Company</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>About TheLaalten.com</li>
            <li>Editorial Standards</li>
            <li>Contact</li>
            <li>Careers</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5 text-xs text-muted-foreground flex flex-wrap justify-between gap-2">
          <span>© {new Date().getFullYear()} TheLaalten.com — All rights reserved.</span>
          <span>Built for the next decade of newsrooms.</span>
        </div>
      </div>
    </footer>
  );
}