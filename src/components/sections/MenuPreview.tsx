import { Link } from "@tanstack/react-router";
import { MENU } from "@/data/menu";
import { MenuCard } from "@/components/MenuCard";
import { SectionHeader } from "@/components/SectionHeader";
import { ArrowRight } from "lucide-react";

export function MenuPreview() {
  const items = MENU.slice(0, 8);
  return (
    <section id="menu" className="relative py-20 md:py-24 bg-secondary/50 bg-grain border-y border-border/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="The Menu"
          title="From the kitchen, the grill & the cellar"
          subtitle="A seasonal selection — eight plates from across the menu. Visit the full menu for everything we're serving tonight."
        />
        <div className="mt-14 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {items.map((item, i) => (
            <MenuCard key={item.id} item={item} index={i} />
          ))}
        </div>
        <div className="mt-14 flex justify-center">
          <Link
            to="/menu"
            className="group inline-flex items-center gap-3 bg-foreground text-background px-8 py-4 text-sm tracking-widest uppercase font-medium hover:bg-primary transition-colors"
          >
            Load Full Menu
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
