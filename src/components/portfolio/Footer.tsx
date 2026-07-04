import { Reveal } from "./Reveal";
import { Quote } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-gradient-to-b from-transparent to-black py-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 track-lines opacity-30" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange/10 blur-[160px]" />

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <Quote className="mx-auto h-10 w-10 text-orange" />
        </Reveal>
        <Reveal delay={120}>
          <blockquote className="mt-6 font-display text-2xl font-medium leading-snug text-snow sm:text-3xl md:text-4xl">
            "Leadership is not about holding a position; it is about creating opportunities for others to succeed."
          </blockquote>
        </Reveal>

        <Reveal delay={260}>
          <div className="mt-12 flex flex-col items-center gap-1">
            <div className="h-px w-16 bg-gradient-to-r from-transparent via-orange to-transparent" />
            <p className="mt-4 font-display text-lg font-semibold text-snow">Daksh Maluskar</p>
            <p className="text-sm text-orange">Football Head · Sports Secretary Candidate</p>
            <p className="mt-1 text-xs uppercase tracking-[0.3em] text-ash">
              Vidyalankar Institute of Technology
            </p>
          </div>
        </Reveal>

        <Reveal delay={400}>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-3 text-[11px] uppercase tracking-widest text-ash/70">
            <span>© {new Date().getFullYear()} Daksh Maluskar</span>
            <span className="h-1 w-1 rounded-full bg-ash/40" />
            <span>Built for VIT Sports Council</span>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
