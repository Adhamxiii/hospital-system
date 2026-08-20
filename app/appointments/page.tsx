import type { Metadata } from "next";

import { PatientAppointments } from "@/features/appointments/components/patient-appointments";

export const metadata: Metadata = {
  title: "My Appointments | MedCare",
  description:
    "View and manage your MedCare appointments, track status updates, and book new visits.",
};

export default function AppointmentsPage() {
  return (
    <main className="grow">
      <PatientAppointments />
    </main>
  );
}
