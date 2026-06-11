import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import hero from "@/assets/hero.jpg";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section id="home" ref={ref} className="relative h-screen w-full overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={hero}
          alt="Aurélia fine dining"
          className="h-full w-full object-cover"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 vignette" />
        <div className="absolute inset-0 bg-background/40" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="flex items-center gap-4 mb-8"
        >
          <span className="h-px w-12 bg-primary/60" />
          <span className="text-[10px] tracking-[0.5em] uppercase text-primary">Est. 1972 · Maison Aurélia</span>
          <span className="h-px w-12 bg-primary/60" />
        </motion.div>

        <h1 className="max-w-5xl">
          {"A Symphony of".split(" ").map((w, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 60, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1.2, delay: 0.6 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block text-6xl md:text-8xl lg:text-[9rem] leading-[0.95] mr-4 text-foreground"
            >
              {w}
            </motion.span>
          ))}
          <motion.span
            initial={{ opacity: 0, y: 60, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.4, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="block italic text-gradient-gold text-6xl md:text-8xl lg:text-[9rem] leading-[0.95]"
          >
            Flavor & Fire
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-8 max-w-xl text-muted-foreground text-base md:text-lg font-light tracking-wide"
        >
          A Michelin-celebrated culinary atelier where heritage techniques meet
          a modern, deeply personal vision of fine dining.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.7 }}
          className="mt-12 flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#menu"
            className="group relative overflow-hidden bg-primary text-primary-foreground px-9 py-4 text-[11px] tracking-[0.3em] uppercase rounded-full transition-transform hover:scale-[1.02]"
          >
            <span className="relative z-10">Explore Menu</span>
            <span className="absolute inset-0 bg-gradient-to-r from-[oklch(0.82_0.13_80)] via-[oklch(0.92_0.09_90)] to-[oklch(0.82_0.13_80)] opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
      >
        <span className="text-[9px] tracking-[0.4em] uppercase text-muted-foreground">Scroll</span>
        <div className="h-12 w-px bg-gradient-to-b from-primary/60 to-transparent relative overflow-hidden">
          <motion.span
            animate={{ y: [-40, 48] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-0 h-4 bg-primary"
          />
        </div>
      </motion.div>
    </section>
  );
}
