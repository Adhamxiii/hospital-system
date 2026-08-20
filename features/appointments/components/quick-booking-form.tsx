"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "convex/react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { quickBookingDefaultValues } from "../actions";
import { bookingSchema, toDateInputValue } from "../schema";
import type { BookingFormValues } from "../types";

export function QuickBookingForm() {
  const today = toDateInputValue(new Date());
  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: quickBookingDefaultValues,
  });

  const createAppointment = useMutation(api.appointments.createAppointment);
  const doctors = useQuery(api.doctors.getDoctorsByCategory, {
    category: form.watch("department"),
  });

  async function onSubmit(values: BookingFormValues) {
    try {
      await createAppointment({
        doctorId: values.doctorId
          ? (values.doctorId as Id<"doctors">)
          : undefined,
        department: values.department,
        date: values.date || new Date().toISOString(),
        notes: values.notes,
      });
      toast.success("Appointment created successfully");
      form.reset(undefined, { keepIsSubmitSuccessful: true });
    } catch (error) {
      console.error(error);
      toast.error("Failed to create appointment");
    }
  }

  const { isSubmitting, isSubmitSuccessful, errors } = form.formState;

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-6"
    >
      <FieldGroup>
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="quick-booking-name">Name</FieldLabel>
              <Input
                {...field}
                id="quick-booking-name"
                autoComplete="name"
                placeholder="Full name"
                disabled={isSubmitting}
                aria-invalid={fieldState.invalid}
                aria-describedby={
                  fieldState.invalid ? "quick-booking-name-error" : undefined
                }
              />
              {fieldState.invalid ? (
                <FieldError
                  id="quick-booking-name-error"
                  errors={[fieldState.error]}
                />
              ) : null}
            </Field>
          )}
        />

        <div className="grid grid-cols-2 gap-2">
          <Controller
            name="department"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="quick-booking-department">
                  Department
                </FieldLabel>
                <Select
                  name={field.name}
                  value={field.value || null}
                  onValueChange={(value) => {
                    field.onChange(value ?? "");
                    form.setValue("doctorId", "");
                  }}
                  disabled={isSubmitting}
                >
                  <SelectTrigger
                    id="quick-booking-department"
                    className="w-full"
                    aria-invalid={fieldState.invalid}
                    aria-describedby={
                      fieldState.invalid
                        ? "quick-booking-department-error"
                        : undefined
                    }
                  >
                    <SelectValue placeholder="Select a department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Cardiology">Cardiology</SelectItem>
                    <SelectItem value="Dermatology">Dermatology</SelectItem>
                    <SelectItem value="Pediatrics">Pediatrics</SelectItem>
                    <SelectItem value="Neurology">Neurology</SelectItem>
                    <SelectItem value="Oncology">Oncology</SelectItem>
                    <SelectItem value="Orthopedics">Orthopedics</SelectItem>
                    <SelectItem value="Psychiatry">Psychiatry</SelectItem>
                    <SelectItem value="Gastroenterology">
                      Gastroenterology
                    </SelectItem>
                  </SelectContent>
                </Select>
                {fieldState.invalid ? (
                  <FieldError
                    id="quick-booking-department-error"
                    errors={[fieldState.error]}
                  />
                ) : null}
              </Field>
            )}
          />

          <Controller
            name="doctorId"
            control={form.control}
            render={({ field, fieldState }) => {
              const doctorItems =
                doctors?.map((doctor) => ({
                  value: doctor._id,
                  label: doctor.name,
                })) ?? [];

              return (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="quick-booking-doctor">Doctor</FieldLabel>
                  <Select
                    name={field.name}
                    items={doctorItems}
                    value={field.value || null}
                    onValueChange={(value) => field.onChange(value ?? "")}
                    disabled={isSubmitting || doctorItems.length === 0}
                  >
                    <SelectTrigger
                      id="quick-booking-doctor"
                      className="w-full"
                      aria-invalid={fieldState.invalid}
                      aria-describedby={
                        fieldState.invalid
                          ? "quick-booking-doctor-error"
                          : undefined
                      }
                    >
                      <SelectValue placeholder="Select a doctor" />
                    </SelectTrigger>
                    <SelectContent>
                      {doctorItems.map((doctor) => (
                        <SelectItem key={doctor.value} value={doctor.value}>
                          {doctor.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {fieldState.invalid ? (
                    <FieldError
                      id="quick-booking-doctor-error"
                      errors={[fieldState.error]}
                    />
                  ) : null}
                </Field>
              );
            }}
          />
        </div>

        <Controller
          name="date"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="quick-booking-date">Date</FieldLabel>
              <Input
                {...field}
                id="quick-booking-date"
                type="date"
                min={today}
                disabled={isSubmitting}
                aria-invalid={fieldState.invalid}
                aria-describedby={
                  fieldState.invalid ? "quick-booking-date-error" : undefined
                }
              />
              {fieldState.invalid ? (
                <FieldError
                  id="quick-booking-date-error"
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
              <FieldLabel htmlFor="quick-booking-notes">Notes</FieldLabel>
              <Textarea
                {...field}
                id="quick-booking-notes"
                placeholder="Optional details for this appointment"
                disabled={isSubmitting}
                maxLength={500}
                aria-invalid={fieldState.invalid}
                aria-describedby={
                  fieldState.invalid ? "quick-booking-notes-error" : undefined
                }
              />
              {fieldState.invalid ? (
                <FieldError
                  id="quick-booking-notes-error"
                  errors={[fieldState.error]}
                />
              ) : null}
            </Field>
          )}
        />
      </FieldGroup>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-red-600 hover:bg-red-600/90 text-white border-0"
      >
        {isSubmitting ? "Booking…" : "Book Appointment"}
      </Button>

      {errors.root?.message ? (
        <p className="text-sm text-destructive" role="alert">
          {errors.root.message}
        </p>
      ) : null}

      {isSubmitSuccessful ? (
        <output className="block text-sm text-foreground">
          Booking request submitted.
        </output>
      ) : null}
    </form>
  );
}
