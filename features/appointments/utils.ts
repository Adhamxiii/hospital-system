import { format } from "date-fns";

export type AppointmentStatus = "pending" | "confirmed" | "cancelled";

export function formatAppointmentDate(timestamp: string): string {
  const date = new Date(Number(timestamp));
  if (Number.isNaN(date.getTime())) {
    return "Invalid date";
  }
  return format(date, "EEEE, MMM d, yyyy · h:mm a");
}

export function appointmentStatusLabel(status: AppointmentStatus): string {
  switch (status) {
    case "pending":
      return "Pending";
    case "confirmed":
      return "Confirmed";
    case "cancelled":
      return "Cancelled";
  }
}
