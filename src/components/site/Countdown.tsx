import { useEffect, useState } from "react";
import { FEST_START } from "@/lib/site";

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [
    { label: "Days", v: Math.floor(s / 86400) },
    { label: "Hours", v: Math.floor((s % 86400) / 3600) },
    { label: "Minutes", v: Math.floor((s % 3600) / 60) },
    { label: "Seconds", v: s % 60 },
  ];
}

export function Countdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const p = parts(now === null ? 0 : FEST_START.getTime() - now);
  const live = now !== null && FEST_START.getTime() <= now;
  return (
    <div role="timer" aria-label="Countdown to TECHITHON'27" className="grid grid-cols-4 gap-2 sm:gap-4">
      {p.map((x) => (
        <div key={x.label} className="glass rounded-xl px-2 py-3 text-center sm:px-5 sm:py-4">
          <div className="font-display text-2xl font-bold tabular-nums sm:text-4xl">
            {now === null ? "--" : String(x.v).padStart(2, "0")}
          </div>
          <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground sm:text-xs">{x.label}</div>
        </div>
      ))}
      {live && <p className="col-span-4 text-center text-sm text-accent">The fest is live!</p>}
    </div>
  );
}
