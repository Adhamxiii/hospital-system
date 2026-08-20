import { bookingSchema } from "./schema";
import type { AppointmentActionState, BookingFormValues } from "./types";

export const quickBookingDefaultValues: BookingFormValues = {
  name: "",
  doctorId: "",
  department: "",
  date: "",
  notes: "",
};

export async function submitQuickBooking(
  values: BookingFormValues,
): Promise<AppointmentActionState> {
  const parsed = bookingSchema.safeParse(values);

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Please check the form.",
    };
  }

  return {
    status: "success",
    message: "Booking request submitted.",
  };
}
