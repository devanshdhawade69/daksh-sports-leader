import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";
import { CheckCircle2 } from "lucide-react";

const steps = [
  { title: "Athletics Extendee", desc: "Extended into athletics operations, learning coordination and event logistics." },
  { title: "Football Head", desc: "Appointed to lead football at VIT — planning, coaching liaison, and match-day command." },
  { title: "Conducted Football Tournament", desc: "Delivered a full inter-college style tournament with seamless coordination." },
  { title: "Successfully Conducted Football Tournament", desc: "Delivered a full inter-college style tournament with seamless coordination." },
  { title: "Ensured Player Safety and Medical Support", desc: "Set up on-ground medical presence and rapid response protocols." },
  { title: "Maintained Discipline with Zero Misconduct", desc: "Zero disciplinary incidents across the tournament — a standard, not an exception." },
  { title: "Assisted in Remaining Sports League Events", desc: "Supported cricket, kabaddi, kho-kho and more after football wrapped." },
  { title: "Sports Secretary Candidate", desc: "Ready to lead the entire Sports Council with a bold, inclusive plan." },
];

export function Timeline() {
  return (
    <section id="journey" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 track-lines opacity-[0.04]" />
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Journey"
          title="From player to leader"
          description="Every role earned. Every event delivered. A track record built one match, one meeting, one decision at a time."
        />

        <div className="relative mx-auto mt-16 max-w-3xl">
          <div className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-orange/60 via-orange/20 to-transparent md:left-1/2" />

          <ul className="space-y-10">
            {steps.map((s, i) => {
              const right = i % 2 === 1;
              return (
                <Reveal as="li" key={s.title} delay={i * 80}>
                  <div
                    className={`relative flex flex-col gap-4 md:grid md:grid-cols-2 md:items-center md:gap-10 ${
                      right ? "md:[&>*:first-child]:col-start-2" : ""
                    }`}
                  >
                    <div className={`glass group relative rounded-2xl p-6 transition-all hover:-translate-y-1 hover:border-orange/40 hover:shadow-[0_20px_60px_-20px_var(--brand-orange)] ${right ? "md:text-left" : "md:text-right"}`}>
                      <div className="flex items-center gap-3 md:flex-row-reverse md:justify-between">
                        <span className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-orange">
                          Step {String(i + 1).padStart(2, "0")}
                        </span>
                        <CheckCircle2 className="h-4 w-4 text-orange" />
                      </div>
                      <h3 className="mt-3 font-display text-xl font-semibold text-snow">{s.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ash">{s.desc}</p>
                    </div>

                    {/* Dot */}
                    <span className="absolute left-6 -translate-x-1/2 md:left-1/2">
                      <span className="relative grid h-4 w-4 place-items-center">
                        <span className="absolute inset-0 animate-ping rounded-full bg-orange/40" />
                        <span className="relative h-3 w-3 rounded-full bg-orange shadow-[0_0_20px_var(--brand-orange)]" />
                      </span>
                    </span>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
