"use client";

import { Show, SignInButton } from "@clerk/nextjs";
import { useConvexAuth, useMutation, useQuery } from "convex/react";
import { CalendarDays, CalendarPlus } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Id } from "@/convex/_generated/dataModel";
import { appointmentRequests } from "../requests";
import type { AppointmentStatus } from "../utils";
import { AppointmentCard } from "./appointment-card";

const ALL_STATUSES = "all" as const;

type StatusFilter = typeof ALL_STATUSES | AppointmentStatus;

export function PatientAppointments() {
  const { isAuthenticated, isLoading: authLoading } = useConvexAuth();
  const appointments = useQuery(
    appointmentRequests.listMine,
    isAuthenticated ? {} : "skip",
  );
  const cancelAppointment = useMutation(appointmentRequests.cancel);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>(ALL_STATUSES);

  const filteredAppointments = useMemo(() => {
    if (!appointments) {
      return [];
    }

    if (statusFilter === ALL_STATUSES) {
      return appointments;
    }

    return appointments.filter(
      (appointment) => appointment.status === statusFilter,
    );
  }, [appointments, statusFilter]);

  const statusCounts = useMemo(() => {
    if (!appointments) {
      return { all: 0, pending: 0, confirmed: 0, cancelled: 0 };
    }

    return {
      all: appointments.length,
      pending: appointments.filter((item) => item.status === "pending").length,
      confirmed: appointments.filter((item) => item.status === "confirmed")
        .length,
      cancelled: appointments.filter((item) => item.status === "cancelled")
        .length,
    };
  }, [appointments]);

  async function handleCancel(appointmentId: Id<"appointments">) {
    await cancelAppointment({ appointmentId });
  }

  const filters: { value: StatusFilter; label: string; count: number }[] = [
    { value: ALL_STATUSES, label: "All", count: statusCounts.all },
    { value: "pending", label: "Pending", count: statusCounts.pending },
    { value: "confirmed", label: "Confirmed", count: statusCounts.confirmed },
    { value: "cancelled", label: "Cancelled", count: statusCounts.cancelled },
  ];

  const isLoading =
    authLoading || (isAuthenticated && appointments === undefined);

  return (
    <section className="bg-muted/30 py-12 md:py-16">
      <div className="container mx-auto max-w-4xl px-4">
        <div className="mb-10 max-w-2xl">
          <p className="mb-2 text-sm font-medium tracking-wide text-primary uppercase">
            Your care
          </p>
          <h1 className="mb-3 text-4xl font-bold tracking-tight md:text-5xl">
            My <span className="text-primary">Appointments</span>
          </h1>
          <p className="text-muted-foreground">
            Track upcoming visits, confirmed bookings, and past requests in one
            place.
          </p>
        </div>

        <Show when="signed-out">
          <Card className="mx-auto max-w-lg shadow-sm">
            <CardHeader className="items-center text-center">
              <span className="mb-2 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <CalendarDays className="size-6" aria-hidden="true" />
              </span>
              <CardTitle>Sign in to view appointments</CardTitle>
              <CardDescription>
                Your booking history is linked to your MedCare account.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center pb-8">
              <SignInButton>
                <Button>Sign in</Button>
              </SignInButton>
            </CardContent>
          </Card>
        </Show>

        <Show when="signed-in">
          <div className="mb-8 space-y-4 rounded-2xl border border-border bg-background/80 p-4 shadow-sm backdrop-blur-sm md:p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <fieldset className="flex flex-wrap gap-2">
                <legend className="sr-only">Filter by status</legend>
                {filters.map((filter) => (
                  <Button
                    key={filter.value}
                    type="button"
                    size="sm"
                    variant={
                      statusFilter === filter.value ? "default" : "outline"
                    }
                    aria-pressed={statusFilter === filter.value}
                    onClick={() => setStatusFilter(filter.value)}
                  >
                    {filter.label}
                    <span className="text-muted-foreground">
                      ({filter.count})
                    </span>
                  </Button>
                ))}
              </fieldset>

              <Button
                variant="outline"
                size="sm"
                className="shrink-0"
                render={<Link href="/doctors" />}
              >
                <CalendarPlus className="size-4" aria-hidden="true" />
                Book new visit
              </Button>
            </div>
          </div>

          <p className="mb-6 text-sm text-muted-foreground">
            {isLoading
              ? "Loading appointments…"
              : `${filteredAppointments.length} appointment${filteredAppointments.length === 1 ? "" : "s"}`}
          </p>

          {isLoading ? (
            <div className="space-y-4">
              {["a", "b", "c"].map((key) => (
                <div
                  key={key}
                  className="h-52 animate-pulse rounded-xl border border-border bg-card"
                />
              ))}
            </div>
          ) : filteredAppointments.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
              <CalendarDays className="mb-3 size-10 text-muted-foreground" />
              <h2 className="mb-1 text-lg font-semibold">
                {statusFilter === ALL_STATUSES
                  ? "No appointments yet"
                  : `No ${statusFilter} appointments`}
              </h2>
              <p className="mb-6 max-w-md text-sm text-muted-foreground">
                {statusFilter === ALL_STATUSES
                  ? "Book your first visit with one of our specialists."
                  : "Try another filter or book a new appointment."}
              </p>
              <Button render={<Link href="/doctors" />}>Find a doctor</Button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredAppointments.map((appointment) => (
                <AppointmentCard
                  key={appointment._id}
                  appointment={appointment}
                  onCancel={handleCancel}
                />
              ))}
            </div>
          )}
        </Show>
      </div>
    </section>
  );
}
