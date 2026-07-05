import heroImg from "./../../assets/WhatsApp Image 2026-07-05 at 21.44.09.jpeg";
import { Reveal } from "./Reveal";
import { Particles } from "./Particles";
import { Counter } from "./Counter";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28"
      style={{ background: "var(--gradient-hero)" }}
    >
      {/* Running track lines */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 track-lines opacity-40" />
      {/* Grid glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-orange/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-40 h-96 w-96 rounded-full bg-orange/10 blur-[140px]" />
      <Particles count={28} />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-orange/30 bg-orange/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-orange">
              <Sparkles className="h-3.5 w-3.5" />
              Sports Secretary Candidate · VIT
            </span>
          </Reveal>

          <Reveal delay={120}>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] text-snow sm:text-6xl md:text-7xl lg:text-[5.25rem]">
              Daksh <br />
              <span className="text-gradient-orange">Maluskar</span>
            </h1>
          </Reveal>

          <Reveal delay={220}>
            <p className="mt-6 max-w-xl font-display text-base font-medium text-ash sm:text-lg">
              Athlete · Football Head · Event Leader · Sports Secretary Candidate
            </p>
          </Reveal>

          <Reveal delay={320}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ash/90 sm:text-lg">
              Passionate about building a stronger sporting culture at Vidyalankar Institute of Technology
              through leadership, discipline, teamwork, and innovation. Dedicated to creating opportunities
              for every student to participate, compete, and grow.
            </p>
          </Reveal>

          <Reveal delay={420}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#journey"
                className="group inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3.5 text-sm font-semibold text-ink shadow-[0_10px_40px_-10px_var(--brand-orange)] transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_60px_-10px_var(--brand-orange)] animate-pulse-glow"
              >
                View My Journey
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#vision"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-snow backdrop-blur-md transition-all hover:border-orange/50 hover:bg-white/10"
              >
                My Vision
              </a>
            </div>
          </Reveal>

          <Reveal delay={560}>
            <div className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-white/10 pt-8">
              {[
                { n: 6, s: "+", l: "Leadership Roles" },
                { n: 10, s: "+", l: "Events Led" },
                { n: 0, s: "", l: "Misconducts" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="font-display text-3xl font-bold text-snow">
                    <Counter value={s.n} suffix={s.s} />
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-wider text-ash">{s.l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative">
            {/* Football outline */}
            <svg
              aria-hidden
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 text-orange/25 animate-float"
              viewBox="0 0 100 100"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            >
              <circle cx="50" cy="50" r="45" />
              <polygon points="50,30 65,42 60,60 40,60 35,42" />
              <line x1="50" y1="5" x2="50" y2="30" />
              <line x1="95" y1="50" x2="65" y2="42" />
              <line x1="5" y1="50" x2="35" y2="42" />
              <line x1="30" y1="90" x2="40" y2="60" />
              <line x1="70" y1="90" x2="60" y2="60" />
            </svg>

            <div className="glass relative overflow-hidden rounded-[2rem] p-2 shadow-[var(--shadow-elegant)]">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-orange/20 via-transparent to-transparent" />
              <img
                src={heroImg}
                alt="Daksh Maluskar portrait"
                width={1024}
                height={1280}
                className="relative w-full rounded-[1.6rem] object-cover"
              />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-2xl bg-ink/70 px-4 py-3 backdrop-blur-xl">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-orange">Football Head</div>
                  <div className="font-display text-sm font-semibold text-snow">VIT Sports Council</div>
                </div>
                <div className="h-9 w-px bg-white/15" />
                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-[0.3em] text-ash">Class of</div>
                  <div className="font-display text-sm font-semibold text-snow">2028 · IT</div>
                </div>
              </div>
            </div>

            <div className="pointer-events-none absolute -bottom-8 -left-8 h-32 w-32 rounded-full border border-orange/30 animate-float" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
