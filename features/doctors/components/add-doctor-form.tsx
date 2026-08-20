"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "convex/react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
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
import { createDoctorDefaultValues } from "../actions";
import { doctorRequests } from "../requests";
import { createDoctorSchema, parseExpertise } from "../schema";
import type { CreateDoctorFormValues } from "../types";
import { DoctorPreviewCard } from "./doctor-preview-card";

export function AddDoctorForm() {
  const categories = useQuery(doctorRequests.categories);
  const createDoctor = useMutation(doctorRequests.create);

  const form = useForm<CreateDoctorFormValues>({
    resolver: zodResolver(createDoctorSchema),
    defaultValues: createDoctorDefaultValues,
  });

  const categoryItems =
    categories?.map((category) => ({
      value: category.name,
      label: category.name,
    })) ?? [];

  const previewValues = form.watch();
  const imageIsValid = createDoctorSchema.shape.image.safeParse(
    previewValues.image,
  ).success;

  async function onSubmit(values: CreateDoctorFormValues) {
    try {
      await createDoctor({
        name: values.name,
        category: values.category,
        image: values.image,
        bio: values.bio,
        expertise: parseExpertise(values.expertise),
        experience: Number(values.experience),
        location: values.location,
        contact: values.contact,
      });
      toast.success("Doctor created successfully");
      form.reset(createDoctorDefaultValues);
    } catch {
      toast.error("Failed to create doctor");
      form.setError("root", {
        message: "Failed to create doctor. Please try again.",
      });
    }
  }

  const { isSubmitting, errors } = form.formState;
  const categoriesReady = categories !== undefined;

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_22rem]">
      <form noValidate onSubmit={form.handleSubmit(onSubmit)}>
        <Card className="overflow-hidden shadow-sm">
          <CardHeader className="border-b">
            <CardTitle className="text-xl font-semibold">
              Doctor profile
            </CardTitle>
            <CardDescription>
              Add a specialist to the directory. All fields are required.
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-6">
            <FieldGroup>
              <div className="grid gap-5 sm:grid-cols-2">
                <Controller
                  name="name"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="add-doctor-name">
                        Full name
                      </FieldLabel>
                      <Input
                        {...field}
                        id="add-doctor-name"
                        autoComplete="name"
                        placeholder="Dr. Jane Rivera"
                        disabled={isSubmitting}
                        aria-invalid={fieldState.invalid}
                        aria-describedby={
                          fieldState.invalid
                            ? "add-doctor-name-error"
                            : undefined
                        }
                      />
                      {fieldState.invalid ? (
                        <FieldError
                          id="add-doctor-name-error"
                          errors={[fieldState.error]}
                        />
                      ) : null}
                    </Field>
                  )}
                />

                <Controller
                  name="category"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="add-doctor-category">
                        Department
                      </FieldLabel>
                      <Select
                        name={field.name}
                        items={categoryItems}
                        value={field.value || null}
                        onValueChange={(value) => field.onChange(value ?? "")}
                        disabled={isSubmitting || !categoriesReady}
                      >
                        <SelectTrigger
                          id="add-doctor-category"
                          className="w-full"
                          aria-invalid={fieldState.invalid}
                          aria-describedby={
                            fieldState.invalid
                              ? "add-doctor-category-error"
                              : undefined
                          }
                        >
                          <SelectValue
                            placeholder={
                              categoriesReady
                                ? "Select a department"
                                : "Loading departments…"
                            }
                          />
                        </SelectTrigger>
                        <SelectContent>
                          {categoryItems.map((category) => (
                            <SelectItem
                              key={category.value}
                              value={category.value}
                            >
                              {category.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {fieldState.invalid ? (
                        <FieldError
                          id="add-doctor-category-error"
                          errors={[fieldState.error]}
                        />
                      ) : null}
                    </Field>
                  )}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Controller
                  name="experience"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="add-doctor-experience">
                        Years of experience
                      </FieldLabel>
                      <Input
                        {...field}
                        id="add-doctor-experience"
                        type="number"
                        inputMode="numeric"
                        min={0}
                        max={70}
                        placeholder="12"
                        disabled={isSubmitting}
                        aria-invalid={fieldState.invalid}
                        aria-describedby={
                          fieldState.invalid
                            ? "add-doctor-experience-error"
                            : undefined
                        }
                      />
                      {fieldState.invalid ? (
                        <FieldError
                          id="add-doctor-experience-error"
                          errors={[fieldState.error]}
                        />
                      ) : null}
                    </Field>
                  )}
                />

                <Controller
                  name="contact"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="add-doctor-contact">
                        Contact
                      </FieldLabel>
                      <Input
                        {...field}
                        id="add-doctor-contact"
                        autoComplete="tel"
                        placeholder="+1 (555) 010-0100"
                        disabled={isSubmitting}
                        aria-invalid={fieldState.invalid}
                        aria-describedby={
                          fieldState.invalid
                            ? "add-doctor-contact-error"
                            : undefined
                        }
                      />
                      {fieldState.invalid ? (
                        <FieldError
                          id="add-doctor-contact-error"
                          errors={[fieldState.error]}
                        />
                      ) : null}
                    </Field>
                  )}
                />
              </div>

              <Controller
                name="location"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="add-doctor-location">
                      Location
                    </FieldLabel>
                    <Input
                      {...field}
                      id="add-doctor-location"
                      autoComplete="street-address"
                      placeholder="123 Health Avenue, Medical District"
                      disabled={isSubmitting}
                      aria-invalid={fieldState.invalid}
                      aria-describedby={
                        fieldState.invalid
                          ? "add-doctor-location-error"
                          : undefined
                      }
                    />
                    {fieldState.invalid ? (
                      <FieldError
                        id="add-doctor-location-error"
                        errors={[fieldState.error]}
                      />
                    ) : null}
                  </Field>
                )}
              />

              <Controller
                name="image"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="add-doctor-image">
                      Photo URL
                    </FieldLabel>
                    <Input
                      {...field}
                      id="add-doctor-image"
                      type="url"
                      inputMode="url"
                      placeholder="https://images.example.com/doctor.jpg"
                      disabled={isSubmitting}
                      aria-invalid={fieldState.invalid}
                      aria-describedby={
                        fieldState.invalid
                          ? "add-doctor-image-error"
                          : "add-doctor-image-hint"
                      }
                    />
                    <FieldDescription id="add-doctor-image-hint">
                      Use a public HTTPS image URL.
                    </FieldDescription>
                    {fieldState.invalid ? (
                      <FieldError
                        id="add-doctor-image-error"
                        errors={[fieldState.error]}
                      />
                    ) : null}
                  </Field>
                )}
              />

              <Controller
                name="expertise"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="add-doctor-expertise">
                      Expertise
                    </FieldLabel>
                    <Input
                      {...field}
                      id="add-doctor-expertise"
                      placeholder="Preventive cardiology, Hypertension"
                      disabled={isSubmitting}
                      aria-invalid={fieldState.invalid}
                      aria-describedby={
                        fieldState.invalid
                          ? "add-doctor-expertise-error"
                          : "add-doctor-expertise-hint"
                      }
                    />
                    <FieldDescription id="add-doctor-expertise-hint">
                      Separate skills with commas.
                    </FieldDescription>
                    {fieldState.invalid ? (
                      <FieldError
                        id="add-doctor-expertise-error"
                        errors={[fieldState.error]}
                      />
                    ) : null}
                  </Field>
                )}
              />

              <Controller
                name="bio"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="add-doctor-bio">Biography</FieldLabel>
                    <Textarea
                      {...field}
                      id="add-doctor-bio"
                      placeholder="Board-certified specialist focused on…"
                      disabled={isSubmitting}
                      maxLength={500}
                      rows={5}
                      aria-invalid={fieldState.invalid}
                      aria-describedby={
                        fieldState.invalid ? "add-doctor-bio-error" : undefined
                      }
                    />
                    {fieldState.invalid ? (
                      <FieldError
                        id="add-doctor-bio-error"
                        errors={[fieldState.error]}
                      />
                    ) : null}
                  </Field>
                )}
              />
            </FieldGroup>

            {errors.root?.message ? (
              <p className="mt-5 text-sm text-destructive" role="alert">
                {errors.root.message}
              </p>
            ) : null}
          </CardContent>

          <CardFooter className="justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              disabled={isSubmitting}
              onClick={() => form.reset(createDoctorDefaultValues)}
            >
              Clear
            </Button>
            <Button type="submit" disabled={isSubmitting || !categoriesReady}>
              {isSubmitting ? "Creating…" : "Create doctor"}
            </Button>
          </CardFooter>
        </Card>
      </form>

      <aside aria-label="Live preview" className="lg:sticky lg:top-20">
        <p className="mb-3 text-sm font-medium text-foreground">Live preview</p>
        <DoctorPreviewCard values={previewValues} imageIsValid={imageIsValid} />
      </aside>
    </div>
  );
}
