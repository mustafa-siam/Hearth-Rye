import { motion } from "framer-motion";
import chef from "@/assets/about-chef.jpg";

export function About() {
  return (
    <section id="about" className="relative py-20 md:py-24 bg-background border-y border-border/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-border">
            <img
              src={chef}
              alt="Executive Chef Marcus Hale in the kitchen"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden md:block bg-primary text-primary-foreground p-6 max-w-[200px]">
            <p className="font-display text-3xl leading-none">12 yrs</p>
            <p className="mt-2 text-xs tracking-widest uppercase">Serving Manhattan</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <span className="eyebrow">Our Story</span>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] text-foreground">
            A neighborhood table, set <em className="italic font-light text-primary">a little higher</em>.
          </h2>
          <div className="mt-6 h-px w-16 bg-primary" />
          <p className="mt-6 text-base sm:text-lg text-muted-foreground leading-relaxed">
            Chef Marcus Hale opened Hearth &amp; Rye in 2014 with a stubborn idea: American cooking — honest, rooted, regional — deserves the same rigor as the world's great cuisines. A decade later, the room still hums with that same conviction.
          </p>
          <p className="mt-5 text-base text-muted-foreground leading-relaxed">
            We source from heritage ranches in Texas, oyster beds off Long Island, and farms a few hours upstate. The wood-fire grill runs from open to close. Everything else is made by hand, in-house, every day.
          </p>

          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
            {[
              { k: "Est.", v: "2014" },
              { k: "Awards", v: "11+" },
              { k: "Seats", v: "84" },
            ].map((s) => (
              <div key={s.k}>
                <dt className="text-xs tracking-widest uppercase text-muted-foreground">{s.k}</dt>
                <dd className="mt-2 font-display text-3xl text-foreground">{s.v}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
