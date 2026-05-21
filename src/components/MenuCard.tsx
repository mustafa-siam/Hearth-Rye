import { motion } from "framer-motion";
import type { MenuItem } from "@/data/menu";

export function MenuCard({ item, index = 0 }: { item: MenuItem; index?: number }) {
  const finalPrice = item.discount
    ? item.price * (1 - item.discount / 100)
    : item.price;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.04, 0.3), ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col bg-card border border-border/70 p-3 sm:p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(80,40,20,0.25)] hover:border-primary/40"
    >
      <div className="relative overflow-hidden aspect-[4/3] sm:aspect-square">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/0" />

        {/* Top-left badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1.5">
          {item.popular && (
            <span className="inline-flex items-center gap-1 bg-primary text-primary-foreground text-[10px] font-medium tracking-widest uppercase px-2 py-1">
              ★ Popular
            </span>
          )}
          {item.discount && (
            <span className="inline-flex items-center bg-foreground text-background text-[10px] font-medium tracking-widest uppercase px-2 py-1">
              −{item.discount}%
            </span>
          )}
        </div>

        {/* Floating price chip */}
        <div className="absolute top-2 right-2 bg-background/95 backdrop-blur px-2.5 py-1 border border-border/70 text-right">
          {item.discount && (
            <span className="block text-[10px] text-muted-foreground line-through leading-none">
              ${item.price.toFixed(0)}
            </span>
          )}
          <span className="block text-sm sm:text-base font-display font-semibold text-foreground leading-tight">
            ${finalPrice.toFixed(0)}
          </span>
        </div>
      </div>

      <div className="pt-3 sm:pt-4 flex flex-col gap-1">
        <span className="eyebrow text-[10px]">{item.category}</span>
        <h3 className="font-display text-lg sm:text-xl text-foreground leading-tight">
          {item.name}
        </h3>
        {item.description && (
          <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2">
            {item.description}
          </p>
        )}
      </div>
    </motion.article>
  );
}
