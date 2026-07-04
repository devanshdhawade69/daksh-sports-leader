import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function Loader() {
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setDone(true), 1400);
    const t2 = setTimeout(() => setGone(true), 2000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-[100] grid place-items-center bg-ink transition-opacity duration-500",
        done && "opacity-0",
      )}
    >
      <div className="relative flex flex-col items-center gap-6">
        <div className="relative grid h-24 w-24 place-items-center">
          <span className="absolute inset-0 animate-ping rounded-full bg-orange/30" />
          <span className="absolute inset-2 rounded-full border-2 border-orange/40" />
          <span className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-orange to-orange-glow font-display text-xl font-bold text-ink">
            DM
          </span>
        </div>
        <div className="h-0.5 w-40 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-1/2 animate-[marquee_1.2s_linear_infinite] bg-gradient-to-r from-transparent via-orange to-transparent" />
        </div>
        <p className="font-display text-xs uppercase tracking-[0.4em] text-ash">
          Loading Portfolio
        </p>
      </div>
    </div>
  );
}
