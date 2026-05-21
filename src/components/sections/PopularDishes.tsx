import { MENU } from "@/data/menu";
import { MenuCard } from "@/components/MenuCard";
import { SectionHeader } from "@/components/SectionHeader";

export function PopularDishes() {
  const items = MENU.filter((m) => m.popular).slice(0, 4);
  return (
    <section className="relative py-20 md:py-24 bg-background border-y border-border/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Chef's Picks"
          title="What guests are loving"
          subtitle="A handful of plates our regulars keep coming back for. Sourced from American farms, ranches and waters."
        />
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {items.map((item, i) => (
            <MenuCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
