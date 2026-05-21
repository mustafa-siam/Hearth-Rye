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
      className="group relative flex flex-col bg-card border border-border/70 p-2.5 sm:p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_oklch(0.38_0.065_155/0.35)] hover:border-primary/50"
    >
      <div className="relative overflow-hidden aspect-[4/3] sm:aspect-square">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/0" />

        {/* Top-left badge — only one shows at a time on mobile (popular wins) */}
        <div className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 flex flex-col gap-1">
          {item.popular && (
            <span className="inline-flex items-center gap-0.5 bg-primary text-primary-foreground text-[9px] sm:text-[10px] font-medium tracking-widest uppercase px-1.5 py-0.5 sm:px-2 sm:py-1">
              ★ <span className="hidden sm:inline">Popular</span><span className="sm:hidden">Pop</span>
            </span>
          )}
          {item.discount && !item.popular && (
            <span className="inline-flex items-center bg-foreground text-background text-[9px] sm:text-[10px] font-medium tracking-widest uppercase px-1.5 py-0.5 sm:px-2 sm:py-1">
              −{item.discount}%
            </span>
          )}
        </div>

        {/* Floating price chip — compact, single line on mobile */}
        <div className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 bg-background/95 backdrop-blur px-2 py-0.5 sm:px-2.5 sm:py-1 border border-border/70 flex items-baseline gap-1">
          {item.discount && (
            <span className="text-[9px] sm:text-[10px] text-muted-foreground line-through leading-none">
              ${item.price.toFixed(0)}
            </span>
          )}
          <span className="text-sm sm:text-base font-display font-semibold text-foreground leading-tight">
            ${finalPrice.toFixed(0)}
          </span>
        </div>

        {/* Stack discount under popular on desktop only */}
        {item.popular && item.discount && (
          <span className="hidden sm:inline-flex absolute top-10 left-2 items-center bg-foreground text-background text-[10px] font-medium tracking-widest uppercase px-2 py-1">
            −{item.discount}%
          </span>
        )}
      </div>

      <div className="pt-2.5 sm:pt-4 flex flex-col gap-1">
        <span className="eyebrow text-[9px] sm:text-[10px]">{item.category}</span>
        <h3 className="font-display text-base sm:text-xl text-foreground leading-tight">
          {item.name}
        </h3>
        {item.description && (
          <p className="text-[11px] sm:text-sm text-muted-foreground line-clamp-2 leading-snug">
            {item.description}
          </p>
        )}
      </div>
    </motion.article>
  );
}
