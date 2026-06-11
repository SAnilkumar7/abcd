import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";

export function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], ["-10%", "15%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section id="about" ref={ref} className="relative py-32 md:py-48 overflow-hidden">
      <div className="absolute inset-0 noise opacity-[0.03] pointer-events-none" />
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div className="relative h-[600px] hidden lg:block">
          <motion.div style={{ y: y1 }} className="absolute top-0 left-0 w-[70%] h-[55%] overflow-hidden rounded-sm luxe-shadow">
            <img src={gallery1} alt="Dining room" className="w-full h-full object-cover hover:scale-110 transition-transform duration-[2s]" loading="lazy" />
          </motion.div>
          <motion.div style={{ y: y2 }} className="absolute bottom-0 right-0 w-[60%] h-[55%] overflow-hidden rounded-sm luxe-shadow">
            <img src={gallery2} alt="Wine service" className="w-full h-full object-cover hover:scale-110 transition-transform duration-[2s]" loading="lazy" />
          </motion.div>
          <div className="absolute -top-10 -left-10 w-32 h-32 border border-primary/30 rounded-full animate-float" />
          <div className="absolute bottom-10 left-1/2 text-[120px] font-display italic text-gradient-gold leading-none opacity-30 select-none">52</div>
        </div>

        <div>
          <SectionLabel>Our Story</SectionLabel>
          <Reveal>
            <h2 className="text-5xl md:text-6xl lg:text-7xl leading-[1.02] mb-8">
              Five decades of <span className="italic text-gradient-gold">quiet obsession</span> with the perfect plate.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6 font-light">
              Founded in 1972 in a candlelit townhouse on Rue Saint-Honoré,
              Aurélia has grown from an intimate neighborhood retreat into a
              destination for those who treat a meal as an art form.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-muted-foreground text-lg leading-relaxed mb-12 font-light">
              Chef Léon Marchetti leads a brigade of twenty-two, sourcing
              produce from a single biodynamic farm and aging meats in our
              cellar for as long as ninety days. Every detail is deliberate.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="grid grid-cols-3 gap-6 pt-10 border-t border-gold">
              {[
                { n: "3", l: "Michelin Stars" },
                { n: "52", l: "Years of Craft" },
                { n: "24", l: "Course Tasting" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="text-4xl md:text-5xl font-display text-gradient-gold">{s.n}</div>
                  <div className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mt-2">{s.l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
