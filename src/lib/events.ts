import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

export type FestEvent = Database["public"]["Tables"]["events"]["Row"];

export const eventsQuery = () =>
  queryOptions({
    queryKey: ["events"],
    queryFn: async (): Promise<FestEvent[]> => {
      const { data, error } = await supabase.from("events").select("*").order("sort_order");
      if (error) throw new Error("Could not load events");
      return data;
    },
  });

export function teamLabel(e: Pick<FestEvent, "team_min" | "team_max">) {
  if (e.team_max === 1) return "Individual";
  if (e.team_min === e.team_max) return `${e.team_min} members`;
  return `${e.team_min}–${e.team_max} members`;
}
