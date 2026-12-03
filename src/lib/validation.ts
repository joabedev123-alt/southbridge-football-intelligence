import { z } from "zod";

const email = z.string().trim().email();

export const clubRequestSchema = z
  .object({
    club: z.string().trim().min(2).max(120),
    name: z.string().trim().min(2).max(120),
    role: z.string().trim().min(2).max(120),
    email,
    whatsapp: z.string().trim().max(40).optional().or(z.literal("")),
    position: z.string().trim().min(1),
    ageMin: z.coerce.number().int().min(16).max(45),
    ageMax: z.coerce.number().int().min(16).max(45),
    foot: z.enum(["right", "left", "any"]),
    market: z.string().trim().min(1),
    traits: z.string().trim().min(10).max(2000),
    dealType: z.string().trim().min(1),
    budget: z.string().trim().min(1),
    salary: z.string().trim().max(80).optional().or(z.literal("")),
    window: z.string().trim().min(1),
    confidentialBudget: z.boolean().optional().default(false),
    consent: z.literal(true),
    website: z.string().max(0).optional().or(z.literal("")),
    locale: z.enum(["es", "en", "pt"]),
  })
  .refine((data) => data.ageMax >= data.ageMin, {
    message: "ageRange",
    path: ["ageMax"],
  });

export const agentRequestSchema = z.object({
  name: z.string().trim().min(2).max(120),
  agency: z.string().trim().min(2).max(160),
  country: z.string().trim().min(2).max(80),
  fifaLicence: z.string().trim().min(2).max(240),
  website: z.string().trim().url().optional().or(z.literal("")),
  linkedin: z.string().trim().url().optional().or(z.literal("")),
  email,
  whatsapp: z.string().trim().min(5).max(40),
  markets: z.string().trim().min(2).max(240),
  portfolio: z.string().trim().min(10).max(2000),
  interest: z.string().trim().min(10).max(2000),
  consent: z.literal(true),
  company: z.string().max(0).optional().or(z.literal("")),
  locale: z.enum(["es", "en", "pt"]),
});

export type ClubRequestInput = z.infer<typeof clubRequestSchema>;
export type AgentRequestInput = z.infer<typeof agentRequestSchema>;
