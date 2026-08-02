import { z } from "zod";

/** Mirrors the Signature Verticals on the homepage, plus Sponsors & Partnership. */
export const VERTICAL_OPTIONS = [
  "International AI Literacy Conference (IAILC 2027)",
  "AI Product Launch Arena",
  "AI Startup & Innovation Showcase",
  "AI Book Launch & Author Forum",
  "AI Expo & Technology Exhibition",
  "Invited Talks & Open Knowledge Platform",
  "Sponsors and Partnership Alliance",
] as const;

/** Mirrors the "Who Should Attend" categories on the homepage. */
export const ORGANIZATION_TYPE_OPTIONS = [
  "Academia",
  "Industry",
  "Startup Ecosystem",
  "Government & Public Sector",
  "NGO / Non-Profit",
  "Others",
] as const;

export const registrationSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name"),
  organizationName: z.string().trim().min(2, "Enter your organization name"),
  organizationType: z.enum(ORGANIZATION_TYPE_OPTIONS, {
    message: "Select the type of organization",
  }),
  vertical: z.enum(VERTICAL_OPTIONS, {
    message: "Select a signature vertical",
  }),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid contact number")
    .max(20, "Enter a valid contact number")
    .regex(/^[0-9+()\-\s]+$/, "Enter a valid contact number"),
  email: z.string().trim().min(1, "Enter your email").email("Enter a valid email address"),
});

export type RegistrationInput = z.infer<typeof registrationSchema>;
