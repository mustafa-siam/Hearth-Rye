import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import bg from "@/assets/parallax-bg.jpg";

const QUOTES = [
  {
    q: "The kind of New York restaurant you bring people to when you want them to fall in love with the city all over again.",
    a: "Sarah Whitman",
    role: "The Eater Review",
  },
  {
    q: "A bone-in ribeye that ruins all other steaks, and a wine list that knows exactly what to do about it.",
    a: "James Cohen",
    role: "Manhattan Magazine",
  },
  {
    q: "Twelve years in and Hearth & Rye still feels like a secret. The room. The fire. The crew. All of it.",
    a: "Lena Park",
    role: "Regular since 2016",
  },
  {
    q: "Every visit feels like an occasion. The hospitality is effortless, and the food always exceeds expectations.",
    a: "Michael Torres",
    role: "NYC Dining Guide",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      setCardsToShow(window.innerWidth < 768 ? 1 : 3);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const next = () => {
    if (index < QUOTES.length - cardsToShow) {
      setIndex((prev) => prev + 1);
    }
  };

  const prev = () => {
    if (index > 0) {
      setIndex((prev) => prev - 1);
    }
  };

  const visibleQuotes = QUOTES.slice(
    index,
    index + cardsToShow
  );

  return (
    <section
      className="relative py-24 md:py-32 parallax-fixed text-background border-y border-border/60"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="absolute inset-0 bg-foreground/80" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl text-center mx-auto"
        >
          <span className="eyebrow text-primary-foreground/90">
            Kind Words
          </span>

          <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] text-background">
            What people say about us
          </h2>

          <div className="mt-6 h-px w-16 bg-primary mx-auto" />
        </motion.div>

        <div className="relative mt-14">
          <div
            className={`grid gap-6 ${
              cardsToShow === 1
                ? "grid-cols-1"
                : "md:grid-cols-3"
            }`}
          >
            <AnimatePresence mode="popLayout">
              {visibleQuotes.map((t) => (
                <motion.figure
                  key={t.q}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.4 }}
                  className="bg-background/5 backdrop-blur-sm border border-background/15 p-8 flex flex-col"
                >
                  <Quote className="h-7 w-7 text-primary mb-5" />

                  <blockquote className="font-display text-xl sm:text-2xl leading-snug text-background">
                    "{t.q}"
                  </blockquote>

                  <figcaption className="mt-6 pt-6 border-t border-background/15">
                    <p className="text-sm font-medium tracking-wide text-background">
                      {t.a}
                    </p>

                    <p className="text-xs tracking-widest uppercase text-background/65 mt-1">
                      {t.role}
                    </p>
                  </figcaption>
                </motion.figure>
              ))}
            </AnimatePresence>
          </div>

          {/* Desktop Arrows */}
          <button
            onClick={prev}
            disabled={index === 0}
            aria-label="Previous testimonials"
            className="hidden md:flex absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2
            h-14 w-14 items-center justify-center
            rounded-full
            bg-foreground/80
            backdrop-blur-sm
            border border-background/20
            shadow-xl
            text-primary-foreground/90
            hover:scale-105
            transition-all duration-300
            disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            onClick={next}
            disabled={index >= QUOTES.length - cardsToShow}
            aria-label="Next testimonials"
            className="hidden md:flex absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2
            h-14 w-14 items-center justify-center
            rounded-full
            bg-foreground/80
            backdrop-blur-sm
            border border-background/20
            shadow-xl
            text-primary-foreground/90
            hover:scale-105
            transition-all duration-300
            disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronRight size={22} />
          </button>

          {/* Mobile Arrows */}
          <div className="mt-8 flex items-center justify-center gap-4 md:hidden">
            <button
              onClick={prev}
              disabled={index === 0}
              aria-label="Previous testimonials"
              className="h-12 w-12 flex items-center justify-center rounded-full
              bg-foreground/80 border border-background/20
              shadow-lg text-primary-foreground/90
              disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              onClick={next}
              disabled={index >= QUOTES.length - cardsToShow}
              aria-label="Next testimonials"
              className="h-12 w-12 flex items-center justify-center rounded-full
              bg-foreground/80 border border-background/20
              shadow-lg text-primary-foreground/90
              disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}