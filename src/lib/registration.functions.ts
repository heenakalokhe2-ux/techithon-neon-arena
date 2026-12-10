import { createServerFn } from "@tanstack/react-start";
import { registrationSchema } from "./registration.schema";

export type RegisterResult =
  | { ok: true; regCode: string; eventTitle: string; createdAt: string }
  | { ok: false; error: string };

export const registerParticipant = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => registrationSchema.parse(d))
  .handler(async ({ data }): Promise<RegisterResult> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: ev, error: evErr } = await supabaseAdmin
      .from("events")
      .select("id,title,team_min,team_max")
      .eq("slug", data.eventSlug)
      .maybeSingle();
    if (evErr) return { ok: false, error: "Could not reach the server. Please try again." };
    if (!ev) return { ok: false, error: "The selected event does not exist." };

    const isTeam = data.participation === "team";
    const size = isTeam ? data.members.length + 1 : 1;
    if (size < ev.team_min || size > ev.team_max) {
      return {
        ok: false,
        error: ev.team_max === 1
          ? `${ev.title} is an individual event.`
          : `${ev.title} needs a team of ${ev.team_min}–${ev.team_max} members including you (you have ${size}).`,
      };
    }

    const { data: row, error } = await supabaseAdmin
      .from("registrations")
      .insert({
        full_name: data.fullName,
        email: data.email,
        phone: data.phone,
        college: data.college,
        department: data.department,
        year_of_study: data.year,
        event_id: ev.id,
        participation: data.participation,
        team_name: isTeam ? (data.teamName ?? null) : null,
        team_members: isTeam ? data.members : [],
      })
      .select("reg_code,created_at")
      .single();
    if (error) {
      if (error.code === "23505") return { ok: false, error: `You are already registered for ${ev.title} with this email or mobile number.` };
      console.error("registration insert failed", error.message);
      return { ok: false, error: "Registration failed. Please try again." };
    }
    return { ok: true, regCode: row.reg_code, eventTitle: ev.title, createdAt: row.created_at };
  });
