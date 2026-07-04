import { useMemo } from "react";

export function Particles({ count = 24 }: { count?: number }) {
  const dots = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 2 + Math.random() * 4,
        dx: (Math.random() - 0.5) * 120 + "px",
        dy: -(60 + Math.random() * 160) + "px",
        delay: Math.random() * 6,
        duration: 8 + Math.random() * 8,
      })),
    [count],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((d) => (
        <span
          key={d.id}
          className="absolute rounded-full bg-orange/60"
          style={{
            left: `${d.left}%`,
            top: `${d.top}%`,
            width: d.size,
            height: d.size,
            // @ts-expect-error css vars
            "--dx": d.dx,
            "--dy": d.dy,
            animation: `drift ${d.duration}s ease-out ${d.delay}s infinite`,
            filter: "blur(0.5px)",
          }}
        />
      ))}
    </div>
  );
}
