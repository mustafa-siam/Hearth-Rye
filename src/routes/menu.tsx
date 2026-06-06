import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/sections/Footer";
import { MenuCard } from "@/components/MenuCard";
import { MENU, CATEGORIES } from "@/data/menu";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Full Menu — Hearth & Rye" },
      {
        name: "description",
        content:
          "Browse the full menu at Hearth & Rye: starters, mains, hand-rolled pasta, desserts, and our American-led cellar.",
      },
      { property: "og:title", content: "Full Menu — Hearth & Rye" },
      {
        property: "og:description",
        content:
          "Browse the full menu — starters, mains, pasta, desserts, and our American-led cellar.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/menu" },
    ],
    links: [{ rel: "canonical", href: "/menu" }],
  }),
  component: MenuPage,
});

type SpecialFilter = "All" | "Popular" | "Offer";

function MenuPage() {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
  const [special, setSpecial] = useState<SpecialFilter>("All");
  const [q, setQ] = useState("");

  const items = useMemo(() => {
    return MENU.filter((m) => {
      if (cat !== "All" && m.category !== cat) return false;
      if (special === "Popular" && !m.popular) return false;
      if (special === "Offer" && !m.discount) return false;
      if (q.trim() && !m.name.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [cat, special, q]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        {/* Page header */}
        <header className="pt-32 md:pt-40 pb-12 md:pb-16 bg-secondary/50 bg-grain border-b border-border/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <span className="eyebrow">The Full Menu</span>
            <h1 className="mt-4 font-display text-5xl sm:text-6xl md:text-7xl leading-[1.05] text-foreground">
              Tonight at <em className="italic font-light text-primary">Hearth &amp; Rye</em>
            </h1>
            <p className="mt-5 max-w-xl mx-auto text-base sm:text-lg text-muted-foreground">
              Sourced from American farms, ranches, and waters. Served from open to last call.
            </p>
            <div className="mt-6 h-px w-16 bg-primary mx-auto" />
          </div>
        </header>

        {/* Filters */}
        <section className="sticky top-16 md:top-20 z-30 bg-background/95 backdrop-blur border-b border-border/70">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex flex-col gap-4">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={`px-4 py-2 text-xs cursor-pointer tracking-widest uppercase border transition-colors ${
                    cat === c
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border text-foreground hover:border-primary hover:text-primary"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-2">
                {(["All", "Popular", "Offer"] as SpecialFilter[]).map((s) => (
                  <button
                    key={s}
                    onClick={() => setSpecial(s)}
                    className={`px-3 py-2 text-xs cursor-pointer tracking-widest uppercase border transition-colors ${
                      special === s
                        ? "bg-foreground text-background border-foreground"
                        : "border-border text-muted-foreground hover:text-foreground hover:border-foreground"
                    }`}
                  >
                    {s === "All" ? "All" : s === "Popular" ? "★ Popular" : "On Offer"}
                  </button>
                ))}
              </div>

              <label className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search dishes…"
                  className="w-full bg-secondary/40 border border-border pl-10 pr-3 py-2.5 text-sm focus:outline-none focus:border-primary focus:bg-background transition-colors"
                />
              </label>
            </div>
          </div>
        </section>

        {/* Grid */}
        <section className="py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {items.length === 0 ? (
              <div className="py-24 text-center">
                <p className="font-display text-3xl text-foreground">Nothing matched.</p>
                <p className="mt-3 text-muted-foreground text-sm">
                  Try clearing your search or switching categories.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                {items.map((item, i) => (
                  <MenuCard key={item.id} item={item} index={i} />
                ))}
              </div>
            )}

            <p className="mt-10 text-center text-xs tracking-widest uppercase text-muted-foreground">
              Showing {items.length} of {MENU.length} items
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
