import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";
import {
  Users2, Search, Building2, Dumbbell, HeartPulse,
  Gamepad2, Megaphone, Network, Sparkles, CalendarDays,
} from "lucide-react";

const items = [
  { icon: Users2, title: "Inclusive Sports Culture", desc: "Every student a participant — sport for skill, health, and belonging." },
  { icon: Search, title: "Talent Identification", desc: "Structured trials and scouting programs to surface hidden athletes." },
  { icon: Building2, title: "Better Infrastructure", desc: "Push for upgraded grounds, courts, and practice facilities on campus." },
  { icon: Dumbbell, title: "Equipment Accessibility", desc: "Well-maintained gear for every sport — no student left waiting." },
  { icon: HeartPulse, title: "Fitness & Wellness", desc: "Programs that make fitness a lifestyle, not a semester project." },
  { icon: Gamepad2, title: "New Recreational Leagues", desc: "Fun-first leagues so casual players get their stage too." },
  { icon: Megaphone, title: "Sponsorship Network", desc: "Stronger partnerships to fund travel, gear, and marquee events." },
  { icon: Network, title: "Alumni Collaboration", desc: "Bring back VIT alumni as mentors, sponsors, and role models." },
  { icon: Sparkles, title: "Professional Branding", desc: "A recognizable VIT Sports identity — jerseys, media, and stories." },
  { icon: CalendarDays, title: "Year-Round Events", desc: "A packed calendar so momentum never drops between semesters." },
];

export function Vision() {
  return (
    <section id="vision" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 track-lines opacity-30" />
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Vision for VIT Sports"
          title="Ten commitments. One council."
          description="A concrete blueprint for the next chapter of Vidyalankar Institute of Technology sports."
        />

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 60}>
              <article className="glass group relative h-full overflow-hidden rounded-2xl p-6 transition-all hover:-translate-y-1 hover:border-orange/50">
                <span className="absolute right-4 top-4 font-display text-3xl font-bold text-white/5 transition-colors group-hover:text-orange/20">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/5 text-orange transition-all group-hover:bg-orange group-hover:text-ink">
                  <it.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-base font-semibold text-snow">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ash">{it.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
