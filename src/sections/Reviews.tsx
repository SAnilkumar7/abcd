import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";

const reviews = [
  {
    name: "Isabella Laurent",
    role: "Le Figaro · Critic",
    text: "Aurélia does not merely serve dinner; it composes one. Every plate is a sentence, every course a paragraph in a story that lingers long after the last sip of wine.",
    initial: "IL",
  },
  {
    name: "Marcus Chen",
    role: "Patron · 12 years",
    text: "I have dined in every city of consequence. Aurélia remains the room I think of when I close my eyes and imagine perfection. Quiet, generous, impossibly precise.",
    initial: "MC",
  },
  {
    name: "Sofia Romano",
    role: "World's 50 Best",
    text: "A masterclass in restraint. Marchetti has the rarest gift in our craft: he knows exactly when to stop. The truffle tagliolini alone is worth the journey.",
    initial: "SR",
  },
  {
    name: "James Whitfield",
    role: "Anniversary Guest",
    text: "We came for our tenth anniversary and were treated like the only couple in the room. The candlelight, the soufflé, the gentle hum of strings — flawless.",
    initial: "JW",
  },
];

export function Reviews() {
  const [i, setI] = useState(0);
  const next = () => setI((p) => (p + 1) % reviews.length);
  const prev = () => setI((p) => (p - 1 + reviews.length) % reviews.length);

  useEffect(() => {
    const t = setInterval(next, 7000);
    return () => clearInterval(t);
  }, []);

  const r = reviews[i];

  return (
    <section id="reviews" className="relative py-32 md:py-48 bg-card/30">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <div className="flex justify-center"><SectionLabel>In Their Words</SectionLabel></div>
        <Reveal>
          <h2 className="text-5xl md:text-7xl leading-[1.05] mb-16">
            Voices from <span className="italic text-gradient-gold">the table</span>
          </h2>
        </Reveal>

        <div className="relative min-h-[340px] md:min-h-[280px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex justify-center gap-1 mb-8">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={14} className="fill-primary text-primary" />
                ))}
              </div>
              <p className="text-2xl md:text-3xl lg:text-4xl font-display italic leading-snug text-foreground max-w-3xl mx-auto">
                "{r.text}"
              </p>
              <div className="mt-12 flex flex-col items-center gap-4">
                <div className="w-14 h-14 rounded-full border border-primary flex items-center justify-center font-display text-primary text-lg">
                  {r.initial}
                </div>
                <div>
                  <div className="font-display text-lg">{r.name}</div>
                  <div className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mt-1">{r.role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-6 mt-12">
          <button onClick={prev} className="text-primary hover:scale-110 transition-transform" aria-label="Previous">
            <ChevronLeft size={22} />
          </button>
          <div className="flex gap-2">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                className={`h-px transition-all duration-500 ${idx === i ? "w-10 bg-primary" : "w-5 bg-muted-foreground/40"}`}
                aria-label={`Review ${idx + 1}`}
              />
            ))}
          </div>
          <button onClick={next} className="text-primary hover:scale-110 transition-transform" aria-label="Next">
            <ChevronRight size={22} />
          </button>
        </div>
      </div>
    </section>
  );
}
