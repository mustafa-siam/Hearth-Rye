import { useEffect, useState } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Menu, X, Wheat } from "lucide-react";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/#about", label: "About" },
  { to: "/#gallery", label: "Gallery" },
  { to: "/#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate= useNavigate();
  const { location } = useRouterState();
  const onHome = location.pathname === "/";
  // Solid bar on inner pages; translucent over hero on home
  const solid = scrolled || !onHome;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? "bg-background/95 backdrop-blur border-b border-border/70 text-foreground"
          : "bg-gradient-to-b from-black/55 via-black/30 to-transparent text-background"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 md:h-20 items-center justify-between">
           <button
  type="button"
  onClick={() => {
    navigate({ to: "/" });

    const scrollToHero = () => {
      const hero = document.getElementById("hero");
      if (hero) {
        hero.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    };

    // wait for route render
    requestAnimationFrame(() => {
      requestAnimationFrame(scrollToHero);
    });
  }}
  className="flex items-center gap-2.5 group cursor-pointer"
>
  <Wheat
              className={`h-6 w-6 ${solid ? "text-primary" : "text-accent"} transition-colors`}
              strokeWidth={1.75}
            />
            <span className="font-display text-xl md:text-2xl tracking-wide leading-none">
              Hearth <span className="text-accent">&amp;</span> Rye
            </span>
</button>
          {/* <Link to="/" className="flex items-center gap-2.5 group">
            <Wheat
              className={`h-6 w-6 ${solid ? "text-primary" : "text-accent"} transition-colors`}
              strokeWidth={1.75}
            />
            <span className="font-display text-xl md:text-2xl tracking-wide leading-none">
              Hearth <span className="text-accent">&amp;</span> Rye
            </span>
          </Link> */}

          <nav className="hidden md:flex items-center gap-8">
            {LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="text-sm tracking-wider uppercase hover:text-primary transition-colors"
              >
                {l.label}
              </Link>
            ))}
            <Link to="/" hash="contact"
              className="text-sm tracking-widest uppercase border border-current px-4 py-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
            >
              Reserve
            </Link>
          </nav>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center h-11 w-11 -mr-2"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile */}
      {open && (
        <div className="md:hidden bg-background text-foreground border-t border-border">
          <nav className="px-4 py-4 flex flex-col">
            {LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="py-3 text-sm tracking-widest uppercase border-b border-border/60 last:border-0"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/" hash="contact"
              className="mt-4 text-center text-sm tracking-widest uppercase bg-primary text-primary-foreground px-4 py-3"
            >
              Reserve a Table
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
