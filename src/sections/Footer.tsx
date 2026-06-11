export function Footer() {
  return (
    <footer className="relative border-t border-gold pt-20 pb-10 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-20">
          <div className="text-5xl md:text-7xl font-display tracking-[0.3em] text-gradient-gold">AURÉLIA</div>
          <div className="text-[11px] tracking-[0.5em] uppercase text-muted-foreground mt-6">
            Cuisine · Memory · Ceremony
          </div>
        </div>

        <div className="overflow-hidden mb-20">
          <div className="flex gap-16 animate-scroll-x whitespace-nowrap font-display text-5xl md:text-7xl italic text-primary/10">
            {Array.from({ length: 2 }).map((_, i) => (
              <span key={i} className="flex gap-16">
                <span>Heritage</span><span>·</span><span>Fire</span><span>·</span><span>Light</span><span>·</span><span>Patience</span><span>·</span><span>Heritage</span><span>·</span><span>Fire</span><span>·</span><span>Light</span><span>·</span><span>Patience</span><span>·</span>
              </span>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-10 text-center md:text-left pb-10 border-b border-gold">
          <div>
            <div className="text-[10px] tracking-[0.4em] uppercase text-primary mb-4">Navigation</div>
            <ul className="space-y-2 text-sm font-light text-muted-foreground">
              <li><a className="hover:text-primary transition-colors" href="#about">About</a></li>
              <li><a className="hover:text-primary transition-colors" href="#menu">Menu</a></li>
              <li><a className="hover:text-primary transition-colors" href="#gallery">Gallery</a></li>
              <li><a className="hover:text-primary transition-colors" href="#contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <div className="text-[10px] tracking-[0.4em] uppercase text-primary mb-4">Contact</div>
            <ul className="space-y-2 text-sm font-light text-muted-foreground">
              <li>14 Rue Saint-Honoré</li>
              <li>75001 Paris, France</li>
              <li>+33 1 42 60 87 12</li>
              <li>concierge@aurelia.fr</li>
            </ul>
          </div>
          <div>
            <div className="text-[10px] tracking-[0.4em] uppercase text-primary mb-4">Recognition</div>
            <ul className="space-y-2 text-sm font-light text-muted-foreground">
              <li>★★★ Michelin Guide</li>
              <li>World's 50 Best · No. 12</li>
              <li>La Liste · Top 100</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
          <div>© {new Date().getFullYear()} Maison Aurélia · All rights reserved</div>
          <div>Crafted with care in Paris</div>
        </div>
      </div>
    </footer>
  );
}
