import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";
import g7 from "@/assets/g7.png";
import g8 from "@/assets/g8.png";

const IMAGES = [
  { 
    src: g1, 
    alt: "Restaurant dining room with exposed brick",
    span: "md:col-span-2 md:row-span-2" 
  },
  { 
    src: g3, 
    alt: "Chef working the line",
    span: "" 
  },
  { 
    src: g2, 
    alt: "Sommelier pouring wine tableside",
    span: "" 
  },
  { 
    src: g4, 
    alt: "Cocktail bar with backlit bottles",
    span: "md:col-span-2" 
  },
  { 
    src: g5, 
    alt: "Guests enjoying dinner",
    span: "" 
  },
  { 
    src: g6, 
    alt: "Chef plating a dish with tweezers",
    span: "" 
  },
  { 
    src: g7, 
    alt: "Interior of the restaurant",
    span: "" 
  },
  { 
    src: g8, 
    alt: "Bar area with vintage cocktails",
    span: "" 
  },
];

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const next = useCallback(
    () => setOpen((i) => (i === null ? null : (i + 1) % IMAGES.length)),
    [],
  );
  const prev = useCallback(
    () => setOpen((i) => (i === null ? null : (i - 1 + IMAGES.length) % IMAGES.length)),
    [],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, next, prev]);

  // touch swipe
  let touchX = 0;
  const onTouchStart = (e: React.TouchEvent) => (touchX = e.touches[0].clientX);
  const onTouchEnd = (e: React.TouchEvent) => {
    const dx = e.changedTouches[0].clientX - touchX;
    if (dx > 50) prev();
    else if (dx < -50) next();
  };

  return (
    <section id="gallery" className="relative py-20 md:py-24 bg-secondary/50 bg-grain border-y border-border/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Inside the Room"
          title="A feast for the eyes."
          subtitle="A glimpse at the evenings we love most. From the kitchen, the bar, the dining room — and of course, the food."
        />

        <div 
          className="
            mt-14 
            grid 
            grid-cols-2 
            auto-rows-[200px] 
            gap-3 
            grid-flow-dense 
            md:grid-cols-4 
            md:auto-rows-[240px] 
            md:gap-4
          "
        >
          {IMAGES.map((img, idx) => (
            <motion.button
              key={idx}
              type="button"
              onClick={() => setOpen(idx)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (idx % 6) * 0.05 }}
              className={`group relative overflow-hidden rounded-2xl bg-muted border border-border/70 ${img.span}`}
              aria-label={`Open image: ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
              />
              
              {/* Modern elegant gradient hover treatment */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-foreground/95 flex items-center justify-center p-4"
            onClick={close}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); close(); }}
              aria-label="Close"
              className="absolute top-4 right-4 h-12 w-12 inline-flex items-center justify-center text-background hover:text-primary transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); prev(); }}
              aria-label="Previous"
              className="absolute left-2 sm:left-6 h-12 w-12 inline-flex items-center justify-center text-background hover:text-primary transition-colors"
            >
              <ChevronLeft className="h-8 w-8" />
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); next(); }}
              aria-label="Next"
              className="absolute right-2 sm:right-6 h-12 w-12 inline-flex items-center justify-center text-background hover:text-primary transition-colors"
            >
              <ChevronRight className="h-8 w-8" />
            </button>

            <AnimatePresence mode="wait">
              <motion.img
                key={open}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                src={IMAGES[open].src}
                alt={IMAGES[open].alt}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg shadow-2xl border border-background/10"
              />
            </AnimatePresence>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-background/80 text-xs tracking-widest uppercase">
              {open + 1} / {IMAGES.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}