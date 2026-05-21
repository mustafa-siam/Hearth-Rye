import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Twitter, Wheat } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background/85">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2">
              <span className="inline-block h-7 w-7 border-2 border-primary flex items-center justify-center text-[11px] font-display font-semibold text-background">
                E
              </span>
              <span className="font-display text-2xl tracking-wide text-background">
                Hearth &amp; Rye
              </span>
            </Link>
            <p className="mt-5 max-w-md text-sm text-background/65 leading-relaxed">
              Modern American cooking in downtown Manhattan. Wood-fire grill, hand-rolled pasta, and a cellar built for long evenings.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="social"
                  className="h-10 w-10 inline-flex items-center justify-center border border-background/25 hover:bg-primary hover:border-primary transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow text-primary">Explore</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/menu" className="hover:text-primary transition-colors">Menu</Link></li>
              <li><Link to="/#about" className="hover:text-primary transition-colors">About</Link></li>
              <li><Link to="/#gallery" className="hover:text-primary transition-colors">Gallery</Link></li>
              <li><Link to="/#contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-primary">Visit</p>
            <address className="mt-4 not-italic text-sm text-background/75 leading-relaxed">
              412 West Broadway<br />
              SoHo, New York, NY 10012<br />
              +1 (212) 555-0199
            </address>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-background/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs tracking-wider uppercase text-background/55">
          <p>© {new Date().getFullYear()} Hearth &amp; Rye. All rights reserved.</p>
          <p>Crafted in New York</p>
        </div>
      </div>
    </footer>
  );
}
