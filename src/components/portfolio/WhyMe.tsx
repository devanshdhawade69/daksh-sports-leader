import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";
import { Crown, Rocket, ShieldCheck, Eye } from "lucide-react";

const pillars = [
  {
    icon: Crown,
    title: "Leadership",
    desc: "I've led teams on the field and events off it — leadership is a habit for me, not a headline.",
  },
  {
    icon: Rocket,
    title: "Execution",
    desc: "From concept to closing whistle, I ship events on time, on budget, and on standard.",
  },
  {
    icon: ShieldCheck,
    title: "Responsibility",
    desc: "Zero misconduct incidents on my watch. Safety, discipline, and fairness are non-negotiable.",
  },
  {
    icon: Eye,
    title: "Vision",
    desc: "I don't just want to run the council — I want to redefine what VIT Sports means.",
  },
];

export function WhyMe() {
  return (
    <section id="why" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Why Me"
          title="Built for the role"
          description="Four pillars that guide every decision I make — on the pitch, in the meeting room, and on the council."
        />

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <article className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.01] p-8 transition-all hover:-translate-y-2 hover:border-orange/50 hover:shadow-[0_30px_80px_-30px_var(--brand-orange)]">
                <div className="absolute inset-x-0 -top-24 h-40 bg-gradient-to-b from-orange/20 to-transparent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative">
                  <span className="inline-grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-orange to-orange-glow text-ink shadow-[0_12px_30px_-10px_var(--brand-orange)]">
                    <p.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-bold text-snow">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ash">{p.desc}</p>
                  <div className="mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-orange">
                    <span>0{i + 1}</span>
                    <span className="h-px flex-1 bg-gradient-to-r from-orange to-transparent" />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
