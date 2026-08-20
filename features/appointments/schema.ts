import { z } from "zod";

function startOfLocalDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function toDateInputValue(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export const bookingSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(80, "Name must be at most 80 characters."),
  doctorId: z.string().optional(),
  department: z.string().min(1, "Please select a department."),
  date: z
    .string()
    .min(1, "Please select a date.")
    .refine((value) => {
      const selected = startOfLocalDay(new Date(`${value}T00:00:00`));
      return !Number.isNaN(selected.getTime());
    }, "Please select a valid date.")
    .refine((value) => {
      const selected = startOfLocalDay(new Date(`${value}T00:00:00`));
      const today = startOfLocalDay(new Date());
      return selected >= today;
    }, "Please choose today or a future date."),
  notes: z
    .string()
    .trim()
    .max(500, "Notes must be at most 500 characters.")
    .optional(),
});

export function combineDateAndTime(date: Date, time: string): Date {
  const [hours = "0", minutes = "0"] = time.split(":");
  const scheduled = new Date(date);
  scheduled.setHours(Number(hours), Number(minutes), 0, 0);
  return scheduled;
}

export const doctorBookingSchema = z
  .object({
    date: z.date({ error: "Please select a date." }),
    time: z.string().min(1, "Please select a time."),
    notes: z
      .string()
      .trim()
      .max(500, "Notes must be at most 500 characters.")
      .optional(),
  })
  .superRefine((values, ctx) => {
    const scheduled = combineDateAndTime(values.date, values.time);
    if (
      Number.isNaN(scheduled.getTime()) ||
      scheduled.getTime() <= Date.now()
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["time"],
        message: "Please choose a future date and time.",
      });
    }
  });
