import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";

export function Contact() {
  return (
    <section id="contact" className="relative py-32 md:py-48">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-20">
          <div className="flex justify-center"><SectionLabel>Find Us</SectionLabel></div>
          <Reveal>
            <h2 className="text-5xl md:text-7xl leading-[1.05]">
              Reserve your <span className="italic text-gradient-gold">evening</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <Reveal>
            <div className="glass border-gold border rounded-sm overflow-hidden h-[480px] relative group">
              <iframe
                title="Aurélia location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=2.3258%2C48.8638%2C2.3358%2C48.8688&layer=mapnik"
                className="w-full h-full grayscale contrast-125 brightness-75 hover:grayscale-0 transition-all duration-1000"
                loading="lazy"
              />
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-background/50 to-transparent" />
            </div>
          </Reveal>

          <div className="space-y-px bg-gold/15">
            {[
              { icon: MapPin, title: "Address", lines: ["14 Rue Saint-Honoré", "75001 Paris, France"] },
              { icon: Phone, title: "Reservations", lines: ["+33 1 42 60 87 12", "concierge@aurelia.fr"] },
              { icon: Clock, title: "Hours", lines: ["Tue – Sat · 18:00 – 23:30", "Closed Sunday & Monday"] },
              { icon: Mail, title: "Private Events", lines: ["events@aurelia.fr", "Bookings 14 days in advance"] },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <div className="bg-background p-8 flex items-start gap-6 group hover:bg-card transition-colors duration-500">
                  <c.icon className="text-primary mt-1 shrink-0" size={22} strokeWidth={1.3} />
                  <div className="flex-1">
                    <div className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-2">{c.title}</div>
                    {c.lines.map((l) => (
                      <div key={l} className="font-display text-xl text-foreground">{l}</div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.3}>
              <div className="bg-background p-8 flex items-center gap-6">
                <span className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground">Follow</span>
                <div className="flex gap-5">
                  {[Instagram, Facebook, Twitter].map((Ic, i) => (
                    <a
                      key={i}
                      href="#"
                      className="text-muted-foreground hover:text-primary hover:-translate-y-0.5 transition-all"
                    >
                      <Ic size={18} strokeWidth={1.3} />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
