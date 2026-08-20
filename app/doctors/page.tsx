import type { Metadata } from "next";

import { DoctorsDirectory } from "@/features/doctors/components/doctors-directory";

export const metadata: Metadata = {
  title: "Our Doctors | MedCare",
  description:
    "Browse MedCare specialists by department, search by name or expertise, and view physician profiles.",
};

export default function DoctorsPage() {
  return (
    <main className="grow">
      <DoctorsDirectory />
    </main>
  );
}
