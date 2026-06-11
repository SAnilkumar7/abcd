import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import d1 from "@/assets/dish-1.jpg";
import d2 from "@/assets/dish-2.jpg";
import chef from "@/assets/chef.jpg";
import cs from "@/assets/chef-special.jpg";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";

const images = [
  { src: g1, span: "md:col-span-2 md:row-span-2", alt: "Main dining room" },
  { src: chef, span: "md:row-span-2", alt: "Chef plating" },
  { src: g2, span: "", alt: "Wine service" },
  { src: d1, span: "", alt: "Wagyu" },
  { src: g4, span: "", alt: "Truffle pasta" },
  { src: cs, span: "md:col-span-2", alt: "Homard" },
  { src: g3, span: "md:col-span-2", alt: "Bar" },
  { src: d2, span: "", alt: "Scallops" },
];

export function Gallery() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="gallery" className="relative py-32 md:py-48">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <div className="flex justify-center"><SectionLabel>Atelier</SectionLabel></div>
          <Reveal>
            <h2 className="text-5xl md:text-7xl leading-[1.05]">
              An evening, <span className="italic text-gradient-gold">framed</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3 md:gap-4">
          {images.map((im, i) => (
            <motion.button
              key={i}
              onClick={() => setActive(im.src)}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className={`relative overflow-hidden rounded-sm group cursor-pointer ${im.span}`}
            >
              <img
                src={im.src}
                alt={im.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-background/20 group-hover:bg-background/0 transition-colors duration-500" />
              <div className="absolute inset-x-4 bottom-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500 text-left">
                <div className="text-[10px] tracking-[0.3em] uppercase text-primary">View</div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-xl flex items-center justify-center p-6"
          >
            <button className="absolute top-6 right-6 text-primary" onClick={() => setActive(null)} aria-label="Close">
              <X size={28} />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              src={active}
              alt=""
              className="max-h-[90vh] max-w-[90vw] object-contain rounded-sm luxe-shadow"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
