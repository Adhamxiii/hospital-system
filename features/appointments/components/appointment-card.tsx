"use client";

import {
  Calendar,
  Loader2,
  MapPin,
  Stethoscope,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { Doc, Id } from "@/convex/_generated/dataModel";
import { formatAppointmentDate } from "../utils";
import { AppointmentStatusBadge } from "./appointment-status-badge";

type AppointmentWithDoctor = Doc<"appointments"> & {
  doctor: Doc<"doctors"> | null;
};

type AppointmentCardProps = {
  appointment: AppointmentWithDoctor;
  onCancel: (id: Id<"appointments">) => Promise<void>;
};

export function AppointmentCard({
  appointment,
  onCancel,
}: AppointmentCardProps) {
  const [isCancelling, setIsCancelling] = useState(false);

  async function handleCancel() {
    setIsCancelling(true);
    try {
      await onCancel(appointment._id);
      toast.success("Appointment cancelled");
    } catch {
      toast.error("Could not cancel appointment");
    } finally {
      setIsCancelling(false);
    }
  }

  return (
    <Card className="overflow-hidden shadow-sm transition-shadow hover:shadow-md">
      <CardHeader className="gap-3 border-b bg-muted/20 pb-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-primary uppercase">
              <Calendar className="size-3.5" aria-hidden="true" />
              Appointment
            </p>
            <CardTitle className="text-base font-semibold leading-snug">
              {formatAppointmentDate(appointment.date)}
            </CardTitle>
          </div>
          <AppointmentStatusBadge status={appointment.status} />
        </div>
      </CardHeader>

      <CardContent className="space-y-4 pt-5">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex items-start gap-2.5">
            <Stethoscope
              className="mt-0.5 size-4 shrink-0 text-primary"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs text-muted-foreground">Department</p>
              <Badge variant="secondary" className="mt-1">
                {appointment.department}
              </Badge>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <UserRound
              className="mt-0.5 size-4 shrink-0 text-primary"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs text-muted-foreground">Doctor</p>
              {appointment.doctor ? (
                <Link
                  href={`/doctors/${appointment.doctor._id}`}
                  className="mt-1 inline-block text-sm font-medium hover:text-primary"
                >
                  {appointment.doctor.name}
                </Link>
              ) : (
                <p className="mt-1 text-sm font-medium">To be assigned</p>
              )}
            </div>
          </div>
        </div>

        {appointment.doctor?.location ? (
          <>
            <Separator />
            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
              {appointment.doctor.location}
            </p>
          </>
        ) : null}

        {appointment.notes ? (
          <>
            <Separator />
            <div>
              <p className="mb-1 text-xs text-muted-foreground">Notes</p>
              <p className="text-sm leading-relaxed">{appointment.notes}</p>
            </div>
          </>
        ) : null}
      </CardContent>

      {appointment.status === "pending" ? (
        <CardFooter className="justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isCancelling}
            onClick={handleCancel}
          >
            {isCancelling ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                Cancelling…
              </>
            ) : (
              "Cancel request"
            )}
          </Button>
        </CardFooter>
      ) : null}
    </Card>
  );
}
