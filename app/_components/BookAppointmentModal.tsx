"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "convex/react";
import { format, startOfDay } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";
import type { Id } from "@/convex/_generated/dataModel";
import { appointmentRequests } from "@/features/appointments/requests";
import {
  combineDateAndTime,
  doctorBookingSchema,
} from "@/features/appointments/schema";
import type { DoctorBookingFormValues } from "@/features/appointments/types";

type BookAppointmentModalProps = {
  doctorId: Id<"doctors">;
  doctorName: string;
  department: string;
};

const BookAppointmentModal = ({
  doctorId,
  doctorName,
  department,
}: BookAppointmentModalProps) => {
  const [open, setOpen] = useState(false);
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const createAppointment = useMutation(appointmentRequests.create);

  const form = useForm<DoctorBookingFormValues>({
    resolver: zodResolver(doctorBookingSchema),
    defaultValues: {
      time: "09:00",
      notes: "",
    },
  });

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) {
      form.reset({ time: "09:00", notes: "" });
      setDatePickerOpen(false);
    }
  }

  async function onSubmit(values: DoctorBookingFormValues) {
    try {
      const scheduled = combineDateAndTime(values.date, values.time);
      await createAppointment({
        doctorId,
        department,
        date: scheduled.toISOString(),
        notes: values.notes,
      });
      toast.success("Appointment booked successfully.");
      handleOpenChange(false);
    } catch (error) {
      const message =
        error instanceof Error && error.message === "Unauthorized"
          ? "Please sign in to book an appointment."
          : "Unable to book this appointment. Please try again.";
      toast.error(message);
    }
  }

  const { isSubmitting } = form.formState;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button size="lg" className="flex-1 px-8 text-lg md:flex-none" />
        }
      >
        <CalendarIcon className="mr-2 h-5 w-5" />
        Book Appointment
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <form
          noValidate
          onSubmit={form.handleSubmit(onSubmit)}
          className="grid gap-4"
        >
          <DialogHeader>
            <DialogTitle>Book appointment</DialogTitle>
            <DialogDescription>
              Choose a date and time to see {doctorName}.
            </DialogDescription>
          </DialogHeader>

          <FieldGroup>
            <Controller
              name="date"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="appointment-date">Date</FieldLabel>
                  <Popover
                    open={datePickerOpen}
                    onOpenChange={setDatePickerOpen}
                  >
                    <PopoverTrigger
                      render={
                        <Button
                          id="appointment-date"
                          type="button"
                          variant="outline"
                          className="w-full justify-between font-normal"
                          aria-invalid={fieldState.invalid}
                          aria-describedby={
                            fieldState.invalid
                              ? "appointment-date-error"
                              : undefined
                          }
                        />
                      }
                    >
                      {field.value
                        ? format(field.value, "PPP")
                        : "Select a date"}
                      <CalendarIcon data-icon="inline-end" />
                    </PopoverTrigger>
                    <PopoverContent
                      align="start"
                      className="z-60 w-auto overflow-hidden p-0"
                    >
                      <Calendar
                        mode="single"
                        selected={field.value}
                        defaultMonth={field.value}
                        disabled={{ before: startOfDay(new Date()) }}
                        onSelect={(nextDate) => {
                          field.onChange(nextDate);
                          setDatePickerOpen(false);
                        }}
                      />
                    </PopoverContent>
                  </Popover>
                  {fieldState.invalid ? (
                    <FieldError
                      id="appointment-date-error"
                      errors={[fieldState.error]}
                    />
                  ) : null}
                </Field>
              )}
            />

            <Controller
              name="time"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="appointment-time">Time</FieldLabel>
                  <Input
                    {...field}
                    id="appointment-time"
                    type="time"
                    step={60}
                    disabled={isSubmitting}
                    aria-invalid={fieldState.invalid}
                    aria-describedby={
                      fieldState.invalid ? "appointment-time-error" : undefined
                    }
                  />
                  {fieldState.invalid ? (
                    <FieldError
                      id="appointment-time-error"
                      errors={[fieldState.error]}
                    />
                  ) : null}
                </Field>
              )}
            />

            <Controller
              name="notes"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="appointment-notes">Notes</FieldLabel>
                  <Textarea
                    {...field}
                    id="appointment-notes"
                    placeholder="Optional details for this visit"
                    disabled={isSubmitting}
                    maxLength={500}
                    aria-invalid={fieldState.invalid}
                    aria-describedby={
                      fieldState.invalid ? "appointment-notes-error" : undefined
                    }
                  />
                  {fieldState.invalid ? (
                    <FieldError
                      id="appointment-notes-error"
                      errors={[fieldState.error]}
                    />
                  ) : null}
                </Field>
              )}
            />
          </FieldGroup>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={isSubmitting}
              onClick={() => handleOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Booking…" : "Confirm booking"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default BookAppointmentModal;
