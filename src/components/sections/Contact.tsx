import { motion } from "framer-motion";
import { Clock, MapPin, Phone, Mail } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";

const HOURS = [
  { d: "Monday – Thursday", h: "5:00 PM – 10:00 PM" },
  { d: "Friday", h: "5:00 PM – 11:30 PM" },
  { d: "Saturday", h: "11:00 AM – 11:30 PM" },
  { d: "Sunday", h: "11:00 AM – 9:00 PM" },
];

export function Contact() {
  return (
    <section id="contact" className="relative py-20 md:py-24 bg-background border-y border-border/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get in Touch"
          title="Visit us, call ahead, or just stop by"
          subtitle="We're on West Broadway, between Spring and Broome. Reservations recommended, walk-ins always welcome at the bar."
        />

        <div className="mt-14 grid lg:grid-cols-2 gap-10 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-8"
          >
            <InfoBlock icon={<MapPin className="h-5 w-5" />} title="Location">
              <p>412 West Broadway</p>
              <p>SoHo, New York, NY 10012</p>
            </InfoBlock>

            <InfoBlock icon={<Clock className="h-5 w-5" />} title="Hours">
              <dl className="grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-x-6 gap-y-1">
                {HOURS.map((h) => (
                  <div key={h.d} className="contents">
                    <dt className="text-foreground">{h.d}</dt>
                    <dd className="text-muted-foreground">{h.h}</dd>
                  </div>
                ))}
              </dl>
            </InfoBlock>

            <div className="grid sm:grid-cols-2 gap-6">
              <InfoBlock icon={<Phone className="h-5 w-5" />} title="Reservations">
                <a href="tel:+12125550199" className="hover:text-primary transition-colors">
                  +1 (212) 555-0199
                </a>
              </InfoBlock>
              <InfoBlock icon={<Mail className="h-5 w-5" />} title="Private Events">
                <a href="mailto:events@emberandoak.com" className="hover:text-primary transition-colors break-all">
                  events@emberandoak.com
                </a>
              </InfoBlock>
            </div>

            <a
              href="tel:+12125550199"
              className="inline-flex items-center justify-center bg-primary text-primary-foreground px-7 py-4 text-sm tracking-widest uppercase font-medium hover:bg-primary/90 transition-colors w-full sm:w-auto"
            >
              Call to Reserve
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative aspect-square lg:aspect-auto lg:min-h-[520px] border border-border overflow-hidden"
          >
            <iframe
              title="Restaurant location map"
              src="https://www.google.com/maps?q=412+West+Broadway+New+York+NY&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full grayscale-[20%]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function InfoBlock({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-l-2 border-primary pl-5">
      <div className="flex items-center gap-2 text-primary">
        {icon}
        <span className="eyebrow text-primary">{title}</span>
      </div>
      <div className="mt-3 text-base text-foreground/90 leading-relaxed">{children}</div>
    </div>
  );
}
