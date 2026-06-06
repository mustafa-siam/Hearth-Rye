import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import hero1 from "@/assets/hero-1.png";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.png";
import hero4 from "@/assets/hero-4.png";

const SLIDES = [
  { src: hero1, alt: "Grilled American ribeye with herb butter" },
  { src: hero2, alt: "Warm restaurant interior with edison lighting" },
  { src: hero3, alt: "Seared scallops, fine dining presentation" },
  { src: hero4, alt: "Chef plating a dish in the open kitchen" },
];

export function Hero() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % SLIDES.length), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <section 
    id="hero"
    className="relative h-[100svh] min-h-[640px] w-full overflow-hidden text-background">
      {/* Slider */}
      <AnimatePresence mode="sync">
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.2 }, scale: { duration: 6, ease: "linear" } }}
          className="absolute inset-0"
        >
          <img
            src={SLIDES[i].src}
            alt={SLIDES[i].alt}
            className="h-full w-full object-cover"
            // First image is LCP; subsequent ones can lazy
            loading={i === 0 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : "auto"}
          />
        </motion.div>
      </AnimatePresence>

      {/* Scrim for legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/70" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.55)_100%)]" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-3 text-[0.72rem] sm:text-xs font-medium tracking-[0.28em] uppercase text-accent text-shadow-hero">
            <span className="h-px w-8 bg-accent/80" />
            Modern American Tavern · Est. 2014 · New York
          </span>
          <h1 className="mt-5 font-display text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[1.1] text-background text-shadow-hero">
            Open  <em className="italic font-light text-accent"> fire,whiskey</em>
            <br />
            <span className="text-background">&amp; honest American cooking.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base sm:text-lg text-background/90 text-shadow-hero">
            A neighborhood tavern in downtown Manhattan — dry-aged steaks, wood-fired hearth plates, and a deep cellar of American whiskey.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/#contact"
              className="inline-flex items-center justify-center bg-primary text-primary-foreground px-7 py-4 text-sm tracking-widest uppercase font-medium hover:bg-primary/90 transition-colors"
            >
              Reserve a Table
            </Link>
            <Link
              to="/menu"
              className="inline-flex items-center justify-center border border-background/80 text-background px-7 py-4 text-sm tracking-widest uppercase font-medium hover:bg-background hover:text-foreground transition-colors"
            >
              View the Menu
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex items-center gap-3">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setI(idx)}
            aria-label={`Slide ${idx + 1}`}
            className={`h-[3px] transition-all duration-500 ${
              idx === i ? "w-10 bg-background" : "w-5 bg-background/40 hover:bg-background/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
