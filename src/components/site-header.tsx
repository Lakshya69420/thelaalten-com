import { Link } from "@tanstack/react-router";
import { Search, Moon, Sun, Menu, X } from "lucide-react";
import { useState } from "react";
import { useTheme } from "./theme-provider";
import { categories } from "@/data/articles";

export function SiteHeader() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden p-2 -ml-2 rounded-md hover:bg-muted"
              onClick={() => setOpen((o) => !o)}
              aria-label="Menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <Link to="/" className="flex items-baseline gap-1">
              <span className="font-serif text-2xl font-black tracking-tight text-brand">TheLaalten.com</span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {categories.map((cat) => (
              <Link
                key={cat}
                to="/category/$cat"
                params={{ cat: cat.toLowerCase() }}
                className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-brand transition-colors"
                activeProps={{ className: "px-3 py-2 text-sm font-semibold text-brand" }}
              >
                {cat}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <Link
              to="/search"
              className="p-2 rounded-md hover:bg-muted text-foreground/80"
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </Link>
            <button
              onClick={toggle}
              className="p-2 rounded-md hover:bg-muted text-foreground/80"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="md:hidden pb-4 flex flex-col gap-1 border-t border-border pt-2">
            {categories.map((cat) => (
              <Link
                key={cat}
                to="/category/$cat"
                params={{ cat: cat.toLowerCase() }}
                onClick={() => setOpen(false)}
                className="px-3 py-2 text-sm font-medium rounded-md hover:bg-muted"
              >
                {cat}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}