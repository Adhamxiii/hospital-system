import { Stethoscope } from "lucide-react";
import { AddDoctorForm } from "@/features/doctors/components/add-doctor-form";

export default function AddDoctorPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex items-start gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Stethoscope className="size-5" aria-hidden="true" />
        </span>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Add a new doctor
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Create a directory profile with department, experience, and contact
            details.
          </p>
        </div>
      </div>

      <AddDoctorForm />
    </main>
  );
}
