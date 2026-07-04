import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";
import { CalendarCheck, HeartPulse, ShieldCheck, Handshake, Users } from "lucide-react";

const items = [
  {
    icon: CalendarCheck,
    title: "Tournament Execution",
    desc: "Successfully planned and executed football tournaments with smooth end-to-end coordination.",
  },
  {
    icon: HeartPulse,
    title: "Medical Readiness",
    desc: "Ensured timely medical assistance throughout events — safety before spectacle.",
  },
  {
    icon: ShieldCheck,
    title: "Discipline First",
    desc: "Maintained discipline and respectful conduct across teams, officials, and audiences.",
  },
  {
    icon: Handshake,
    title: "Cross-Sport Support",
    desc: "Supported remaining Sports League tournaments after football events — a team player, not a title holder.",
  },
  {
    icon: Users,
    title: "Volunteer Leadership",
    desc: "Led volunteers through teamwork, accountability, and effective communication.",
  },
];

export function Impact() {
  return (
    <section id="impact" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-orange/[0.03] to-transparent" />
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Leadership Impact"
          title="Results, not resumes"
          description="What actually happened when I led. Concrete outcomes, delivered under real deadlines."
        />

        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 90}>
              <article className="glass group relative flex h-full flex-col gap-4 overflow-hidden rounded-2xl p-7 transition-all hover:-translate-y-1 hover:border-orange/40">
                <div className="flex items-center gap-4">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-orange/30 bg-orange/10 text-orange transition-all group-hover:bg-orange group-hover:text-ink">
                    <it.icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-snow">{it.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-ash">{it.desc}</p>
                <div className="mt-auto h-px w-0 bg-gradient-to-r from-orange to-transparent transition-all duration-500 group-hover:w-full" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
