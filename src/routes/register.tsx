import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery, useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useMemo, useState, type FormEvent } from "react";
import { z } from "zod";
import { CheckCircle2, Copy, Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { PageHero } from "@/components/site/PageHero";
import { eventsQuery, teamLabel } from "@/lib/events";
import { registerParticipant, type RegisterResult } from "@/lib/registration.functions";
import { registrationSchema, YEARS, type RegistrationInput } from "@/lib/registration.schema";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/register")({
  validateSearch: z.object({ event: z.string().optional() }),
  head: () => pageHead("Register", "Register for TECHITHON'27 events — Code Clash, Hackathon, Robo Wars, AI Innovators and more."),
  loader: ({ context }) => context.queryClient.ensureQueryData(eventsQuery()),
  component: RegisterPage,
});

type Member = { name: string; email: string };
const field = "w-full rounded-lg border border-input bg-background/60 px-4 py-3 text-sm outline-hidden transition-colors focus:border-primary focus:ring-2 focus:ring-primary/30";

function RegisterPage() {
  const { event } = Route.useSearch();
  const { data: events } = useSuspenseQuery(eventsQuery());
  const [form, setForm] = useState({
    fullName: "", email: "", phone: "", college: "", department: "", year: "",
    eventSlug: events.some((e) => e.slug === event) ? (event ?? "") : "",
    participation: "individual" as "individual" | "team", teamName: "",
  });
  const [members, setMembers] = useState<Member[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Extract<RegisterResult, { ok: true }> | null>(null);
  const [summary, setSummary] = useState<RegistrationInput | null>(null);
  const register = useServerFn(registerParticipant);
  const selected = useMemo(() => events.find((e) => e.slug === form.eventSlug), [events, form.eventSlug]);
  const teamAllowed = (selected?.team_max ?? 1) > 1;
  const teamRequired = (selected?.team_min ?? 1) > 1;
  const participation = !teamAllowed ? "individual" : teamRequired ? "team" : form.participation;
  const maxMembers = Math.max(0, (selected?.team_max ?? 1) - 1);

  const mutation = useMutation({
    mutationFn: (input: RegistrationInput) => register({ data: input }),
    onSuccess: (r, input) => {
      if (r.ok) { setResult(r); setSummary(input); window.scrollTo({ top: 0, behavior: "smooth" }); }
      else toast.error(r.error);
    },
    onError: () => toast.error("Something went wrong. Check your connection and try again."),
  });

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: "" }));
  };

  function submit(ev: FormEvent) {
    ev.preventDefault();
    const input = { ...form, participation, teamName: participation === "team" ? form.teamName : undefined, members: participation === "team" ? members : [] };
    if (input.teamName === undefined) delete (input as { teamName?: string }).teamName;
    const parsed = registrationSchema.safeParse(input);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const i of parsed.error.issues) { const k = i.path.join("."); if (!errs[k]) errs[k] = i.message; }
      setErrors(errs);
      toast.error("Please fix the highlighted fields.");
      return;
    }
    mutation.mutate(parsed.data);
  }

  if (result && summary) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <div className="glass animate-rise rounded-3xl p-8 text-center shadow-glow sm:p-10">
          <CheckCircle2 className="mx-auto h-16 w-16 text-success" />
          <h1 className="mt-4 font-display text-2xl font-bold sm:text-3xl">You're registered!</h1>
          <p className="mt-2 text-muted-foreground">Welcome to TECHITHON'27. Save your registration ID.</p>
          <div className="mx-auto mt-6 flex max-w-sm items-center justify-between gap-3 rounded-xl border border-primary/50 bg-primary/10 px-5 py-4">
            <span data-testid="reg-code" className="font-mono text-xl font-bold tracking-wider text-accent">{result.regCode}</span>
            <button type="button" aria-label="Copy registration ID" onClick={() => { void navigator.clipboard.writeText(result.regCode); toast.success("Copied"); }} className="rounded-md p-2 hover:bg-secondary"><Copy className="h-4 w-4" /></button>
          </div>
          <dl className="mt-8 grid gap-3 text-left text-sm sm:grid-cols-2">
            {[["Event", result.eventTitle], ["Name", summary.fullName], ["Email", summary.email], ["Mobile", summary.phone], ["College", summary.college], ["Department", summary.department], ["Year", summary.year], ["Participation", summary.participation === "team" ? `Team · ${summary.teamName ?? ""}` : "Individual"]].map(([k, v]) => (
              <div key={k} className="rounded-lg bg-secondary/60 px-4 py-3"><dt className="text-xs text-muted-foreground">{k}</dt><dd className="break-words font-medium">{v}</dd></div>
            ))}
            {summary.members.length > 0 && (
              <div className="rounded-lg bg-secondary/60 px-4 py-3 sm:col-span-2"><dt className="text-xs text-muted-foreground">Team members</dt><dd>{summary.members.map((m) => `${m.name} (${m.email})`).join(", ")}</dd></div>
            )}
          </dl>
          <p className="mt-4 text-xs text-muted-foreground">Registered on {new Date(result.createdAt).toLocaleString("en-IN")}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <button type="button" onClick={() => { setResult(null); setSummary(null); setMembers([]); setForm((f) => ({ ...f, eventSlug: "", teamName: "" })); }} className="rounded-full border border-border px-6 py-3 font-semibold hover:bg-secondary">Register for another event</button>
            <Link to="/arena" className="rounded-full bg-brand px-6 py-3 font-semibold text-primary-foreground">Play in Tech Arena</Link>
          </div>
        </div>
      </div>
    );
  }

  const Err = ({ k }: { k: string }) => errors[k] ? <p role="alert" className="mt-1 text-xs text-destructive">{errors[k]}</p> : null;
  const Text = ({ k, label, type = "text", ph, inputMode }: { k: "fullName" | "email" | "phone" | "college" | "department" | "teamName"; label: string; type?: string; ph: string; inputMode?: "numeric" | "email" }) => (
    <div>
      <label htmlFor={k} className="mb-1.5 block text-sm font-medium">{label}</label>
      <input id={k} type={type} value={form[k]} onChange={set(k)} placeholder={ph} className={field} aria-invalid={!!errors[k]} {...(inputMode ? { inputMode } : {})} />
      <Err k={k} />
    </div>
  );

  return (
    <>
      <PageHero kicker="// REGISTRATION" title={<>Secure your <span className="text-gradient">spot</span>.</>}>
        One registration per event. You'll get a unique registration ID instantly.
      </PageHero>
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_340px]">
        <form noValidate onSubmit={submit} className="glass space-y-8 rounded-3xl p-6 sm:p-8">
          <fieldset className="grid gap-5 sm:grid-cols-2">
            <legend className="mb-4 font-display text-lg font-semibold">Your details</legend>
            {Text({ k: "fullName", label: "Full name", ph: "Aarav Sharma" })}
            {Text({ k: "email", label: "Email address", type: "email", ph: "you@college.edu", inputMode: "email" })}
            {Text({ k: "phone", label: "Mobile number", type: "tel", ph: "9876543210", inputMode: "numeric" })}
            {Text({ k: "college", label: "College name", ph: "Atharva University" })}
            {Text({ k: "department", label: "Department", ph: "Computer Engineering" })}
            <div>
              <label htmlFor="year" className="mb-1.5 block text-sm font-medium">Year of study</label>
              <select id="year" value={form.year} onChange={set("year")} className={field} aria-invalid={!!errors["year"]}>
                <option value="">Select year</option>
                {YEARS.map((y) => <option key={y}>{y}</option>)}
              </select>
              <Err k="year" />
            </div>
          </fieldset>
          <fieldset className="space-y-5">
            <legend className="mb-4 font-display text-lg font-semibold">Event</legend>
            <div>
              <label htmlFor="eventSlug" className="mb-1.5 block text-sm font-medium">Select event</label>
              <select id="eventSlug" value={form.eventSlug} onChange={(e) => { set("eventSlug")(e); setMembers([]); }} className={field} aria-invalid={!!errors["eventSlug"]}>
                <option value="">Choose an event</option>
                {events.map((e) => <option key={e.slug} value={e.slug}>{e.title} — {teamLabel(e)}</option>)}
              </select>
              <Err k="eventSlug" />
            </div>
            {selected && (
              <div role="radiogroup" aria-label="Participation" className="grid grid-cols-2 gap-3">
                {(["individual", "team"] as const).map((p) => {
                  const disabled = p === "team" ? !teamAllowed : teamRequired;
                  return (
                    <button key={p} type="button" role="radio" aria-checked={participation === p} disabled={disabled}
                      onClick={() => setForm((f) => ({ ...f, participation: p }))}
                      className={`rounded-xl border px-4 py-3 text-sm font-semibold capitalize transition-all disabled:cursor-not-allowed disabled:opacity-40 ${participation === p ? "border-primary bg-primary/15 text-foreground shadow-glow" : "border-border text-muted-foreground hover:border-primary/50"}`}>
                      {p}
                    </button>
                  );
                })}
              </div>
            )}
            {selected && participation === "team" && (
              <div className="space-y-4 rounded-2xl border border-border p-4 sm:p-5">
                {Text({ k: "teamName", label: "Team name", ph: "Null Pointers" })}
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium">Team members <span className="text-muted-foreground">(besides you, up to {maxMembers})</span></p>
                    <button type="button" disabled={members.length >= maxMembers} onClick={() => setMembers((m) => [...m, { name: "", email: "" }])} className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-accent/50 px-3 py-1.5 text-xs font-semibold text-accent disabled:opacity-40">
                      <Plus className="h-3.5 w-3.5" /> Add member
                    </button>
                  </div>
                  <Err k="members" />
                  <div className="mt-3 space-y-3">
                    {members.map((m, i) => (
                      <div key={i} className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 sm:grid-cols-[1fr_1fr_auto]">
                        <div>
                          <input aria-label={`Member ${i + 1} name`} placeholder={`Member ${i + 1} name`} value={m.name} onChange={(e) => setMembers((ms) => ms.map((x, j) => j === i ? { ...x, name: e.target.value } : x))} className={field} />
                          <Err k={`members.${i}.name`} />
                        </div>
                        <div className="col-start-1 sm:col-start-auto">
                          <input aria-label={`Member ${i + 1} email`} type="email" placeholder="Email" value={m.email} onChange={(e) => setMembers((ms) => ms.map((x, j) => j === i ? { ...x, email: e.target.value } : x))} className={field} />
                          <Err k={`members.${i}.email`} />
                        </div>
                        <button type="button" aria-label={`Remove member ${i + 1}`} onClick={() => setMembers((ms) => ms.filter((_, j) => j !== i))} className="col-start-2 row-start-1 self-start rounded-lg p-3 text-muted-foreground hover:text-destructive sm:col-start-auto"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </fieldset>
          <button type="submit" disabled={mutation.isPending} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-8 py-4 font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.01] disabled:opacity-60">
            {mutation.isPending ? <><Loader2 className="h-5 w-5 animate-spin" /> Registering…</> : "Complete Registration"}
          </button>
        </form>
        <aside className="space-y-4">
          <div className="glass rounded-2xl p-6">
            <h2 className="font-display font-semibold">Selected event</h2>
            {selected ? (
              <div className="mt-3 space-y-2 text-sm">
                <p className="text-lg font-semibold text-accent">{selected.title}</p>
                <p className="text-muted-foreground">{selected.tagline}</p>
                <p><span className="text-muted-foreground">Team:</span> {teamLabel(selected)}</p>
                <p><span className="text-muted-foreground">When:</span> {selected.schedule}</p>
                <p><span className="text-muted-foreground">Prize:</span> {selected.prize}</p>
                <Link to="/events/$slug" params={{ slug: selected.slug }} className="inline-block pt-2 text-accent hover:underline">View rules →</Link>
              </div>
            ) : <p className="mt-2 text-sm text-muted-foreground">Choose an event to see its details.</p>}
          </div>
          <div className="glass rounded-2xl p-6 text-sm text-muted-foreground">
            <h2 className="font-display font-semibold text-foreground">Good to know</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              <li>Registration is free.</li>
              <li>One email or mobile number can register once per event.</li>
              <li>Carry your college ID on event day.</li>
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}
