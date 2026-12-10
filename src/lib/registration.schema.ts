import { z } from "zod";

export const YEARS = ["1st Year", "2nd Year", "3rd Year", "4th Year", "5th Year", "Postgraduate", "Diploma"] as const;

export const memberSchema = z.object({
  name: z.string().trim().min(2, "Member name is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
});

export const registrationSchema = z
  .object({
    fullName: z.string().trim().min(2, "Enter your full name").max(100).regex(/^[\p{L} .'-]+$/u, "Use letters only"),
    email: z.string().trim().toLowerCase().email("Enter a valid email address").max(255),
    phone: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
    college: z.string().trim().min(2, "Enter your college name").max(150),
    department: z.string().trim().min(2, "Enter your department").max(100),
    year: z.enum(YEARS, { message: "Select your year of study" }),
    eventSlug: z.string().min(1, "Select an event"),
    participation: z.enum(["individual", "team"]),
    teamName: z.string().trim().max(60).optional(),
    members: z.array(memberSchema).max(4),
  })
  .superRefine((v, ctx) => {
    if (v.participation === "team") {
      if (!v.teamName || v.teamName.length < 2) ctx.addIssue({ code: "custom", path: ["teamName"], message: "Enter a team name" });
      if (v.members.length < 1) ctx.addIssue({ code: "custom", path: ["members"], message: "Add at least one teammate" });
    }
  });

export type RegistrationInput = z.infer<typeof registrationSchema>;
