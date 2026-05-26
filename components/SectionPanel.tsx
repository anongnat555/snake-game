import type { ReactNode } from "react";

type SectionPanelProps = {
  eyebrow?: string;
  title: string;
  children: ReactNode;
};

export function SectionPanel({ eyebrow, title, children }: SectionPanelProps) {
  return (
    <section className="rounded-lg border border-petal/70 bg-white/88 p-5 shadow-soft">
      {eyebrow ? (
        <p className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-berry">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-xl font-black text-fig">{title}</h2>
      <div className="mt-4 text-sm leading-6 text-ink/78">{children}</div>
    </section>
  );
}
