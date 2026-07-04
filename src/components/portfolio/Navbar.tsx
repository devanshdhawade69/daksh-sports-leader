import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { href: "#journey", label: "Journey" },
  { href: "#achievements", label: "Achievements" },
  { href: "#impact", label: "Impact" },
  { href: "#vision", label: "Vision" },
  { href: "#why", label: "Why Me" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? (y / h) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "bg-background/70 backdrop-blur-xl border-b border-white/5" : "bg-transparent",
        )}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#hero" className="group flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-orange to-orange-glow font-display text-sm font-bold text-ink shadow-[0_0_20px_-4px_var(--brand-orange)]">
              DM
            </span>
            <span className="font-display text-sm font-semibold tracking-wide text-snow">
              Daksh Maluskar
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-full px-4 py-2 text-sm text-ash transition-colors hover:bg-white/5 hover:text-snow"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#vision"
            className="hidden rounded-full bg-orange px-5 py-2 text-sm font-semibold text-ink transition-all hover:shadow-[0_0_30px_-4px_var(--brand-orange)] md:inline-block"
          >
            My Vision
          </a>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-snow md:hidden"
          >
            <span className="relative block h-3 w-5">
              <span className={cn("absolute inset-x-0 top-0 h-0.5 bg-current transition-transform", open && "translate-y-1.5 rotate-45")} />
              <span className={cn("absolute inset-x-0 bottom-0 h-0.5 bg-current transition-transform", open && "-translate-y-1 -rotate-45")} />
            </span>
          </button>
        </nav>

        {open && (
          <div className="border-t border-white/5 bg-background/95 backdrop-blur-xl md:hidden">
            <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    onClick={() => setOpen(false)}
                    href={l.href}
                    className="block rounded-lg px-3 py-2 text-sm text-ash hover:bg-white/5 hover:text-snow"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="h-0.5 w-full bg-white/5">
          <div
            className="h-full bg-gradient-to-r from-orange to-orange-glow transition-[width] duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>
    </>
  );
}
