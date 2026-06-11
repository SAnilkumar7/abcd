import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Signature } from "@/sections/Signature";
import { MenuSection } from "@/sections/Menu";
import { ChefSpecial } from "@/sections/ChefSpecial";
import { Gallery } from "@/sections/Gallery";
import { Reviews } from "@/sections/Reviews";
import { Experience } from "@/sections/Experience";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="dark relative">
      <LoadingScreen />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Signature />
        <MenuSection />
        <ChefSpecial />
        <Gallery />
        <Reviews />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
