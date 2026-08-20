import { api } from "@/convex/_generated/api";

export const appointmentRequests = {
  create: api.appointments.createAppointment,
  listMine: api.appointments.getMyAppointments,
  cancel: api.appointments.cancelMyAppointment,
} as const;
