import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, Award, Briefcase, Cpu, GraduationCap, Mail, MapPin, Network, Phone, Sparkles, Trophy, Zap } from "lucide-react";
import { Countdown } from "@/components/site/Countdown";
import { EventCard } from "@/components/site/EventCard";
import { SectionTitle } from "@/components/site/PageHero";
import { StatCounter } from "@/components/site/StatCounter";
import { eventsQuery } from "@/lib/events";
import { GALLERY, HERO_IMG } from "@/lib/gallery";
import { CONTACT, SPONSOR_TIERS, pageHead } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => pageHead("Where Innovation Meets Competition", "TECHITHON'27 by Atharva University: 8 flagship tech competitions, ₹3L+ in prizes, 18–20 Feb 2027. Register now."),
  loader: ({ context }) => context.queryClient.ensureQueryData(eventsQuery()),
  component: Index,
});

const WHY = [
  { icon: Trophy, t: "₹3,25,000+ prize pool", d: "Cash prizes, trophies and goodies across eight flagship competitions." },
  { icon: Briefcase, t: "Internships & hiring", d: "Top performers get fast-tracked interviews with our industry partners." },
  { icon: Network, t: "Network with builders", d: "Meet 2,500+ students, mentors, founders and engineers in one place." },
  { icon: GraduationCap, t: "Learn from experts", d: "Workshops and keynotes from practitioners shaping AI, security and robotics." },
  { icon: Award, t: "Certificates for all", d: "Every participant receives a verified digital participation certificate." },
  { icon: Zap, t: "Three days of energy", d: "Hack nights, robot battles, live quizzes and a closing celebration." },
];

function Index() {
  const { data: events } = useSuspenseQuery(eventsQuery());
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <div className="grid-bg animate-grid absolute inset-0 -z-10 opacity-50 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
        <div className="absolute -left-40 top-10 -z-10 h-96 w-96 rounded-full bg-primary/30 blur-3xl" />
        <div className="absolute -right-32 top-40 -z-10 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:pt-24">
          <div className="animate-rise min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 font-mono text-xs tracking-widest text-accent">
              <Sparkles className="h-3.5 w-3.5" /> ATHARVA UNIVERSITY PRESENTS
            </div>
            <p className="mt-6 font-display text-lg font-bold tracking-[0.25em] text-muted-foreground">TECHITHON<span className="text-gradient">'27</span></p>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.05] sm:text-6xl xl:text-7xl">
              WHERE <span className="text-gradient">INNOVATION</span> MEETS COMPETITION.
            </h1>
            <p className="mt-5 font-mono text-sm tracking-[0.35em] text-accent sm:text-base">INNOVATE. COMPETE. CREATE.</p>
            <p className="mt-4 max-w-xl text-muted-foreground">18 – 20 February 2027 · Atharva University Campus, Mumbai</p>
            <div className="mt-8 max-w-xl"><Countdown /></div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/register" search={{}} className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105">
                Register Now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/events" className="inline-flex items-center justify-center rounded-full border border-accent/50 px-7 py-3.5 font-semibold text-accent transition-colors hover:bg-accent/10">
                Explore Events
              </Link>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-md lg:max-w-none">
            <div className="animate-spin-slow absolute inset-0 rounded-full border border-dashed border-primary/40" />
            <div className="animate-spin-slow absolute inset-8 rounded-full border border-accent/30 [animation-direction:reverse]" />
            <div className="absolute inset-16 overflow-hidden rounded-full shadow-glow">
              <img src={HERO_IMG} alt="Glowing futuristic wireframe sphere" fetchPriority="high" width={1280} height={720} className="animate-float h-full w-full scale-125 object-cover" />
            </div>
            {[{ c: "left-0 top-1/4", t: "8 Events" }, { c: "right-0 top-1/2", t: "₹3L+ Prizes" }, { c: "bottom-6 left-1/4", t: "36h Hackathon" }].map((b) => (
              <div key={b.t} className={`glass animate-float absolute ${b.c} rounded-xl px-4 py-2 font-mono text-xs text-accent`}>{b.t}</div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCounter value={2500} suffix="+" label="Participants expected" />
          <StatCounter value={8} label="Flagship competitions" />
          <StatCounter value={325} suffix="K+" label="Prize pool (₹)" />
          <StatCounter value={60} suffix="+" label="Colleges represented" />
        </div>
      </section>

      {/* ABOUT */}
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-24 sm:px-6 lg:grid-cols-2">
        <SectionTitle kicker="// ABOUT THE FEST" title={<>Three days built for <span className="text-gradient">makers</span>.</>} />
        <div className="space-y-4 text-muted-foreground">
          <p>TECHITHON'27 is the flagship annual technology festival of Atharva University — a stage where students turn ideas into prototypes, and prototypes into wins.</p>
          <p>From a 36-hour hackathon to robot combat, AI challenges and capture-the-flag security battles, every event is designed to test real skills against real problems.</p>
          <Link to="/about" className="inline-flex items-center gap-1 font-semibold text-accent hover:underline">More about TECHITHON <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      {/* WHY */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle kicker="// WHY PARTICIPATE" title="More than a competition." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w) => (
            <div key={w.t} className="glass rounded-2xl p-6 transition-all hover:-translate-y-1 hover:border-accent/50 hover:shadow-glow-cyan">
              <w.icon className="h-7 w-7 text-accent" />
              <h3 className="mt-4 font-display font-semibold">{w.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{w.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* EVENTS */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionTitle kicker="// FEATURED EVENTS" title="Pick your battlefield." />
          <Link to="/events" className="inline-flex items-center gap-1 font-semibold text-accent hover:underline">All events <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {events.slice(0, 4).map((e) => <EventCard key={e.id} e={e} />)}
        </div>
      </section>

      {/* PRIZES */}
      <section className="relative overflow-hidden border-y border-border py-24">
        <div className="absolute inset-0 -z-10 bg-primary/5" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionTitle kicker="// PRIZE HIGHLIGHTS" title={<>Over <span className="text-gradient">₹3,25,000</span> up for grabs.</>} />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[...events].sort((a, b) => parseInt(b.prize.replace(/\D/g, "")) - parseInt(a.prize.replace(/\D/g, ""))).slice(0, 3).map((e, i) => (
              <div key={e.id} className={`glass rounded-2xl p-8 text-center ${i === 0 ? "border-primary/60 shadow-glow md:-translate-y-4" : ""}`}>
                <Trophy className={`mx-auto h-10 w-10 ${i === 0 ? "text-primary" : "text-accent"}`} />
                <div className="mt-4 font-display text-4xl font-bold text-gradient">{e.prize}</div>
                <div className="mt-2 font-semibold">{e.title}</div>
                <div className="text-sm text-muted-foreground">{e.category}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* UNIVERSITY */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-24 sm:px-6 lg:grid-cols-2">
        <div className="glass relative overflow-hidden rounded-3xl p-8 sm:p-10">
          <Cpu className="absolute -right-6 -top-6 h-40 w-40 text-primary/10" />
          <p className="font-mono text-xs tracking-[0.3em] text-accent">// HOST INSTITUTION</p>
          <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">Atharva University</h2>
          <p className="mt-4 text-muted-foreground">A Mumbai-based university known for engineering, technology and management education, with industry-linked labs, an active innovation cell and a culture that rewards building things.</p>
          <div className="mt-6 grid grid-cols-3 gap-3 text-center">
            {[["25+", "Years"], ["40+", "Labs"], ["8K+", "Alumni"]].map(([v, l]) => (
              <div key={l} className="rounded-xl bg-secondary p-3"><div className="font-display text-xl font-bold text-accent">{v}</div><div className="text-xs text-muted-foreground">{l}</div></div>
            ))}
          </div>
        </div>
        <div>
          <SectionTitle kicker="// SPONSORS & PARTNERS" title="Powered by the best." sub="Partners who back student innovation." />
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {SPONSOR_TIERS.flatMap((t) => t.names).slice(0, 9).map((n) => (
              <div key={n} className="glass grid h-16 place-items-center rounded-xl px-2 text-center font-display text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground sm:text-sm">{n}</div>
            ))}
          </div>
          <Link to="/sponsors" className="mt-6 inline-flex items-center gap-1 font-semibold text-accent hover:underline">Become a sponsor <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      {/* GALLERY */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionTitle kicker="// PREVIOUS EDITIONS" title="Moments from past fests." />
          <Link to="/gallery" className="inline-flex items-center gap-1 font-semibold text-accent hover:underline">Full gallery <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
          {GALLERY.slice(0, 4).map((g, i) => (
            <figure key={g.src} className={`group relative overflow-hidden rounded-2xl ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
              <img src={g.src} alt={g.title} loading="lazy" width={1280} height={720} className="aspect-video h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-background/90 to-transparent p-3 text-sm font-semibold">{g.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6">
        <div className="glass relative overflow-hidden rounded-3xl p-8 sm:p-12">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/30 blur-3xl" />
          <div className="relative grid gap-8 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <h2 className="font-display text-2xl font-bold sm:text-4xl">Ready to build something legendary?</h2>
              <p className="mt-3 text-muted-foreground">Registrations are open for all eight events. Spots are limited.</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link to="/register" search={{}} className="inline-flex items-center justify-center rounded-full bg-brand px-7 py-3 font-semibold text-primary-foreground shadow-glow">Register Now</Link>
                <Link to="/contact" className="inline-flex items-center justify-center rounded-full border border-border px-7 py-3 font-semibold hover:bg-secondary">Contact Us</Link>
              </div>
            </div>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3"><Mail className="h-5 w-5 shrink-0 text-accent" /><a href={`mailto:${CONTACT.email}`} className="break-all hover:text-accent">{CONTACT.email}</a></li>
              <li className="flex gap-3"><Phone className="h-5 w-5 shrink-0 text-accent" /><a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="hover:text-accent">{CONTACT.phone}</a></li>
              <li className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-accent" />{CONTACT.address}</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
