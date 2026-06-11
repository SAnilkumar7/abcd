import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import chefSpecial from "@/assets/chef-special.jpg";
import chef from "@/assets/chef.jpg";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";

export function ChefSpecial() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <section ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      <motion.div
        style={{ y }}
        className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl pointer-events-none"
        aria-hidden
      >
        <div className="w-full h-full" style={{ background: "var(--gradient-radial-gold)" }} />
      </motion.div>

      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <Reveal className="lg:col-span-7 order-2 lg:order-1">
          <SectionLabel>Tonight's Chef Pick</SectionLabel>
          <div className="text-[11px] tracking-[0.4em] uppercase text-muted-foreground mb-4">N° 24</div>
          <h2 className="text-5xl md:text-7xl lg:text-8xl leading-[0.95] mb-10">
            Murgh <span className="italic text-gradient-gold">Makhani</span>
          </h2>
          <p className="text-lg text-muted-foreground font-light leading-relaxed max-w-xl mb-10">
            Tandoor-charred chicken simmered in a velvet tomato gravy, finished
            with white butter, kasuri methi and a whisper of 24-karat gold —
            served with truffle garlic naan.
          </p>
          <blockquote className="relative pl-8 border-l-2 border-primary py-2 mb-12">
            <p className="text-xl md:text-2xl font-display italic leading-snug text-foreground">
              "A dish should leave you a little quieter than you arrived."
            </p>
            <div className="mt-6 flex items-center gap-4">
              <img src={chef} alt="Chef Vikram Rathore" className="w-14 h-14 object-cover rounded-full border border-primary" loading="lazy" />
              <div>
                <div className="text-sm font-display">Vikram Rathore</div>
                <div className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">Chef de Cuisine</div>
              </div>
            </div>
          </blockquote>
        </Reveal>

        <div className="lg:col-span-5 order-1 lg:order-2 relative mx-auto w-full max-w-md lg:max-w-none">
          <Reveal>
            <div className="relative overflow-hidden rounded-sm luxe-shadow group">
              <img
                src={chefSpecial}
                alt="Murgh Makhani"
                className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition-transform duration-[2s]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent pointer-events-none" />
            </div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-8 -left-8 w-28 h-28 hidden md:block pointer-events-none"
            >
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <defs>
                  <path id="circ" d="M 50,50 m -40,0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0" />
                </defs>
                <text className="fill-primary text-[9px] tracking-[0.3em] uppercase">
                  <textPath href="#circ">Limited · Seasonal · Chef Recommends ·</textPath>
                </text>
              </svg>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>

  );
}
