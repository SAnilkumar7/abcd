import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star } from "lucide-react";
import { menu } from "@/data/menu";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";

const categories = Object.keys(menu);

export function MenuSection() {
  const [active, setActive] = useState(categories[0]);
  const items = menu[active];

  return (
    <section id="menu" className="relative py-32 md:py-48 bg-card/30">
      <div className="absolute inset-0 noise opacity-[0.04] pointer-events-none" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <div className="flex justify-center"><SectionLabel>La Carte</SectionLabel></div>
          <Reveal>
            <h2 className="text-5xl md:text-7xl leading-[1.05]">
              The <span className="italic text-gradient-gold">complete</span> menu
            </h2>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-16">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`relative text-[11px] tracking-[0.25em] uppercase px-5 py-3 rounded-full transition-all duration-300 ${
                  active === c
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-primary border border-gold"
                }`}
              >
                {active === c && (
                  <motion.span
                    layoutId="tab-pill"
                    className="absolute inset-0 bg-primary rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{c}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {items.map((it, i) => (
              <motion.article
                key={it.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="group relative bg-background border border-gold rounded-sm overflow-hidden hover:border-primary/60 transition-all duration-500 luxe-shadow"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={it.image}
                    alt={it.name}
                    loading="lazy"
                    width={1024}
                    height={768}
                    className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                  <span
                    className={`absolute top-3 left-3 inline-block w-3 h-3 border-2 ${
                      it.veg ? "border-emerald-400 bg-emerald-400/40" : "border-red-400 bg-red-400/40"
                    }`}
                    aria-label={it.veg ? "Vegetarian" : "Non-vegetarian"}
                  />
                  <div className="absolute top-3 right-3 bg-background/80 backdrop-blur px-3 py-1 border border-gold">
                    <span className="text-primary font-display text-lg leading-none">{it.price}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-display text-foreground group-hover:text-primary transition-colors">
                    {it.name}
                  </h3>
                  <p className="text-sm text-muted-foreground font-light mt-2 leading-relaxed">{it.desc}</p>
                  {it.rating && (
                    <div className="flex items-center gap-1 mt-4 pt-4 border-t border-gold/30">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          size={12}
                          className={s <= Math.round(it.rating!) ? "fill-primary text-primary" : "text-muted"}
                        />
                      ))}
                      <span className="text-[10px] tracking-widest text-muted-foreground ml-2">{it.rating.toFixed(1)}</span>
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
