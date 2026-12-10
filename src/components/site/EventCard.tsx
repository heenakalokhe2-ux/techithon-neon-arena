import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Bot, Brain, Code2, Globe, Lightbulb, Rocket, ShieldCheck, Trophy, Users } from "lucide-react";
import type { FestEvent } from "@/lib/events";
import { teamLabel } from "@/lib/events";

const ICONS: Record<string, typeof Code2> = {
  "code-clash": Code2, hackathon: Rocket, "robo-wars": Bot, "ai-innovators": Brain,
  "web-warriors": Globe, "cyber-quest": ShieldCheck, "tech-quiz": Lightbulb, "project-expo": Trophy,
};
export const eventIcon = (slug: string) => ICONS[slug] ?? Code2;

export function EventCard({ e }: { e: FestEvent }) {
  const Icon = eventIcon(e.slug);
  return (
    <article className="glass group relative flex flex-col overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow">
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/20 blur-2xl transition-opacity group-hover:opacity-100 md:opacity-0" />
      <div className="relative flex items-start justify-between gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand shadow-glow">
          <Icon className="h-6 w-6 text-primary-foreground" />
        </span>
        <span className="rounded-full border border-accent/40 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-accent">{e.category}</span>
      </div>
      <h3 className="relative mt-5 font-display text-xl font-bold">{e.title}</h3>
      <p className="relative mt-1 text-sm text-accent/90">{e.tagline}</p>
      <p className="relative mt-3 line-clamp-3 text-sm text-muted-foreground">{e.description}</p>
      <div className="relative mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
        <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" />{teamLabel(e)}</span>
        <span className="flex items-center gap-1"><Trophy className="h-3.5 w-3.5" />{e.prize}</span>
      </div>
      <div className="relative mt-6 flex gap-2 pt-2">
        <Link to="/events/$slug" params={{ slug: e.slug }} className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg border border-border px-3 py-2 text-sm hover:bg-secondary">
          Details <ArrowUpRight className="h-4 w-4" />
        </Link>
        <Link to="/register" search={{ event: e.slug }} className="inline-flex flex-1 items-center justify-center rounded-lg bg-brand px-3 py-2 text-sm font-semibold text-primary-foreground">
          Register
        </Link>
      </div>
    </article>
  );
}
