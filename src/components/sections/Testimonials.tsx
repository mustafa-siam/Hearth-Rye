import { motion } from "framer-motion";
import { Quote } from "lucide-react";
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
];

export function Testimonials() {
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
          <span className="eyebrow text-primary-foreground/90">Kind Words</span>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] text-background">
            What people say about us
          </h2>
          <div className="mt-6 h-px w-16 bg-primary mx-auto" />
        </motion.div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {QUOTES.map((t, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="bg-background/5 backdrop-blur-sm border border-background/15 p-8 flex flex-col"
            >
              <Quote className="h-7 w-7 text-primary mb-5" />
              <blockquote className="font-display text-xl sm:text-2xl leading-snug text-background">
                "{t.q}"
              </blockquote>
              <figcaption className="mt-6 pt-6 border-t border-background/15">
                <p className="text-sm font-medium tracking-wide text-background">{t.a}</p>
                <p className="text-xs tracking-widest uppercase text-background/65 mt-1">{t.role}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
