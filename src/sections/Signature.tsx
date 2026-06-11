import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import dish1 from "@/assets/dish-1.jpg";
import dish2 from "@/assets/dish-2.jpg";
import dish3 from "@/assets/dish-3.jpg";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";

const dishes = [
  { img: dish1, name: "Wagyu A5 Tenderloin", desc: "Aged 60 days · smoked bone marrow · gold leaf", price: "€185" },
  { img: dish2, name: "Hokkaido Scallops", desc: "Royal ossetra caviar · brown butter · yuzu zest", price: "€145" },
  { img: dish3, name: "Cocoa Sphere 72%", desc: "Single-origin Madagascar · raspberry coulis · gold dust", price: "€68" },
];

function TiltCard({ d, i }: { d: typeof dishes[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="group relative bg-card border border-gold rounded-sm overflow-hidden"
    >
      <div className="aspect-[4/5] overflow-hidden">
        <img
          src={d.img}
          alt={d.name}
          className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
      </div>
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: "var(--gradient-radial-gold)" }} />
      <div className="absolute bottom-0 inset-x-0 p-8">
        <div className="flex items-baseline justify-between mb-3">
          <h3 className="text-2xl md:text-3xl font-display">{d.name}</h3>
          <span className="text-primary font-display text-2xl">{d.price}</span>
        </div>
        <p className="text-sm text-muted-foreground font-light tracking-wide">{d.desc}</p>
      </div>
      <div className="absolute top-6 left-6 text-[10px] tracking-[0.3em] text-primary/80 uppercase">
        N° 0{i + 1}
      </div>
    </motion.div>
  );
}

export function Signature() {
  return (
    <section className="relative py-32 md:py-48">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-20">
          <div className="flex justify-center"><SectionLabel>Signature Plates</SectionLabel></div>
          <Reveal>
            <h2 className="text-5xl md:text-7xl leading-[1.05]">
              Dishes that <span className="italic text-gradient-gold">linger</span>
              <br />long after the last bite.
            </h2>
          </Reveal>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {dishes.map((d, i) => <TiltCard key={d.name} d={d} i={i} />)}
        </div>
      </div>
    </section>
  );
}
