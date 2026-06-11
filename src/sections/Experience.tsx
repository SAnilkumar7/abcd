import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { Wine, Music2, Flame, Heart } from "lucide-react";

const items = [
  { icon: Flame, title: "Fine Dining", text: "A 24-course chef's journey crafted nightly, rooted in classical French technique." },
  { icon: Heart, title: "Romantic Ambience", text: "Candlelit alcoves, hushed acoustics and a sommelier who knows when not to interrupt." },
  { icon: Wine, title: "Cellar of Note", text: "Twelve thousand bottles across three centuries, kept at temperature in our limestone vault." },
  { icon: Music2, title: "Live Strings", text: "A resident quartet performs Thursday through Saturday from 8 to 11 PM." },
];

export function Experience() {
  return (
    <section className="relative py-32 md:py-48 overflow-hidden">
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-20">
          <div className="flex justify-center"><SectionLabel>The Experience</SectionLabel></div>
          <Reveal>
            <h2 className="text-5xl md:text-7xl leading-[1.05]">
              More than <span className="italic text-gradient-gold">a meal</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-gold/15">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.08}>
              <div className="bg-background p-10 h-full group hover:bg-card transition-colors duration-500">
                <div className="text-[10px] tracking-[0.4em] uppercase text-primary/60 mb-8">0{i + 1}</div>
                <it.icon className="text-primary mb-8" size={28} strokeWidth={1.2} />
                <h3 className="text-2xl font-display mb-4">{it.title}</h3>
                <p className="text-sm text-muted-foreground font-light leading-relaxed">{it.text}</p>
                <div className="h-px w-0 group-hover:w-full bg-primary transition-all duration-700 mt-8" />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <div className="mt-24 text-center">
            <p className="font-display italic text-3xl md:text-5xl leading-tight max-w-4xl mx-auto">
              "We do not chase trends. We chase{" "}
              <span className="text-gradient-gold">memory</span>."
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
