import type { z } from "zod";

import type { bookingSchema, doctorBookingSchema } from "./schema";

export type BookingFormValues = z.infer<typeof bookingSchema>;

export type DoctorBookingFormValues = z.infer<typeof doctorBookingSchema>;

export type AppointmentActionState =
  | { status: "idle"; message: "" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };
