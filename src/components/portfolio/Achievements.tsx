import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";
import { Trophy, Medal, Timer, Bike, Flag, Award } from "lucide-react";

const items = [
  { icon: Trophy, title: "Represented Ruia College", desc: "DSO Football — competed at the district-level stage.", tag: "Football" },
  { icon: Medal, title: "School Kho-Kho Captain", desc: "Led the team to Runner-Up in the tournament.", tag: "Captain" },
  { icon: Timer, title: "3rd Place — 400m Athletics", desc: "Podium finish in one of the toughest track events.", tag: "Athletics" },
  { icon: Bike, title: "Marathon & Cycling", desc: "Endurance participant — stamina built kilometre by kilometre.", tag: "Endurance" },
  { icon: Flag, title: "Athletics Extendee", desc: "Supported the athletics vertical — training, selections, and events.", tag: "Leadership" },
  { icon: Award, title: "Football Head — VIT", desc: "Full ownership of football operations at VIT.", tag: "Leadership" },
];

export function Achievements() {
  return (
    <section id="achievements" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Achievements"
          title="A record that speaks"
          description="Podiums, captaincies, and leadership positions across sports — an athlete who competes and a leader who delivers."
        />

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 80}>
              <article className="glass group relative h-full overflow-hidden rounded-2xl p-6 transition-all hover:-translate-y-1.5 hover:border-orange/40">
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-orange/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-orange to-orange-glow text-ink shadow-[0_10px_30px_-10px_var(--brand-orange)]">
                      <it.icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-ash">
                      {it.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-snow">{it.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ash">{it.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
