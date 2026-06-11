export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 mb-6">
      <span className="h-px w-10 bg-primary/60" />
      <span className="text-[10px] tracking-[0.4em] uppercase text-primary">{children}</span>
    </div>
  );
}
