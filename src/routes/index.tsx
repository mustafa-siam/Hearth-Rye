import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { PopularDishes } from "@/components/sections/PopularDishes";
import { MenuPreview } from "@/components/sections/MenuPreview";
import { About } from "@/components/sections/About";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hearth & Rye — Modern American Chophouse in SoHo, NYC" },
      {
        name: "description",
        content:
          "Dry-aged steaks, hand-rolled pasta, and a serious American cellar in downtown Manhattan. Reservations open nightly at Hearth & Rye.",
      },
      { property: "og:title", content: "Hearth & Rye — Modern American Chophouse in SoHo, NYC" },
      {
        property: "og:description",
        content:
          "Dry-aged steaks, hand-rolled pasta, and a serious American cellar in downtown Manhattan.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <PopularDishes />
        <MenuPreview />
        <About />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
