import { z } from "zod";

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function parseExpertise(value: string): string[] {
  return [
    ...new Set(
      value
        .split(",")
        .map((item) => item.trim())
        .filter((item) => item.length > 0),
    ),
  ];
}

export const createDoctorSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(80, "Name must be at most 80 characters."),
  category: z.string().min(1, "Please select a department."),
  image: z
    .string()
    .trim()
    .min(1, "Image URL is required.")
    .refine(isHttpUrl, "Please enter a valid image URL."),
  bio: z
    .string()
    .trim()
    .min(20, "Bio must be at least 20 characters.")
    .max(500, "Bio must be at most 500 characters."),
  expertise: z
    .string()
    .trim()
    .min(1, "Add at least one area of expertise.")
    .refine(
      (value) => parseExpertise(value).length > 0,
      "Add at least one area of expertise.",
    ),
  experience: z
    .string()
    .trim()
    .min(1, "Enter years of experience.")
    .regex(/^\d+$/, "Experience must be a whole number.")
    .refine((value) => {
      const years = Number(value);
      return years >= 0 && years <= 70;
    }, "Experience must be between 0 and 70 years."),
  location: z
    .string()
    .trim()
    .min(2, "Location must be at least 2 characters.")
    .max(120, "Location must be at most 120 characters."),
  contact: z
    .string()
    .trim()
    .min(5, "Contact must be at least 5 characters.")
    .max(40, "Contact must be at most 40 characters."),
});
