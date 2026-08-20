"use client";

import { useQuery } from "convex/react";
import { Search, Stethoscope } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DoctorCard } from "@/features/doctors/components/doctor-card";
import { doctorRequests } from "@/features/doctors/requests";

const ALL_DEPARTMENTS = "all";

export function DoctorsDirectory() {
  const doctors = useQuery(doctorRequests.list);
  const categories = useQuery(doctorRequests.categories);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState(ALL_DEPARTMENTS);

  const departmentOptions = useMemo(() => {
    const names = categories?.map((category) => category.name) ?? [];
    return [...new Set(names)].sort((a, b) => a.localeCompare(b));
  }, [categories]);

  const filteredDoctors = useMemo(() => {
    if (!doctors) {
      return [];
    }

    const query = search.trim().toLowerCase();

    return [...doctors]
      .filter((doctor) => {
        const matchesDepartment =
          department === ALL_DEPARTMENTS || doctor.category === department;
        if (!matchesDepartment) {
          return false;
        }

        if (query.length === 0) {
          return true;
        }

        const haystack = [
          doctor.name,
          doctor.category,
          doctor.location,
          ...doctor.expertise,
        ]
          .join(" ")
          .toLowerCase();

        return haystack.includes(query);
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [department, doctors, search]);

  const isLoading = doctors === undefined;

  return (
    <section className="bg-muted/30 py-12 md:py-16">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-10 max-w-2xl">
          <p className="mb-2 text-sm font-medium tracking-wide text-primary uppercase">
            Care team
          </p>
          <h1 className="mb-3 text-4xl font-bold tracking-tight md:text-5xl">
            Our <span className="text-primary">Doctors</span>
          </h1>
          <p className="text-muted-foreground">
            Browse specialists across every department. Search by name,
            location, or expertise to find the right physician.
          </p>
        </div>

        <div className="mb-8 space-y-4 rounded-2xl border border-border bg-background/80 p-4 shadow-sm backdrop-blur-sm md:p-5">
          <div className="relative max-w-md">
            <label htmlFor="doctors-search" className="sr-only">
              Search doctors
            </label>
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="doctors-search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name, specialty, or city"
              className="h-9 pl-8"
            />
          </div>

          <fieldset className="flex flex-wrap gap-2">
            <legend className="sr-only">Filter by department</legend>
            <Button
              type="button"
              size="sm"
              variant={department === ALL_DEPARTMENTS ? "default" : "outline"}
              aria-pressed={department === ALL_DEPARTMENTS}
              onClick={() => setDepartment(ALL_DEPARTMENTS)}
            >
              All
            </Button>
            {departmentOptions.map((name) => (
              <Button
                key={name}
                type="button"
                size="sm"
                variant={department === name ? "default" : "outline"}
                aria-pressed={department === name}
                onClick={() => setDepartment(name)}
              >
                {name}
              </Button>
            ))}
          </fieldset>
        </div>

        <p className="mb-6 text-sm text-muted-foreground">
          {isLoading
            ? "Loading specialists…"
            : `${filteredDoctors.length} specialist${filteredDoctors.length === 1 ? "" : "s"}`}
        </p>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {["a", "b", "c", "d", "e", "f", "g", "h"].map((key) => (
              <div
                key={key}
                className="h-105 animate-pulse rounded-xl border border-border bg-card"
              />
            ))}
          </div>
        ) : filteredDoctors.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
            <Stethoscope className="mb-3 size-10 text-muted-foreground" />
            <h2 className="mb-1 text-lg font-semibold">No doctors found</h2>
            <p className="max-w-md text-sm text-muted-foreground">
              Try a different search or choose another department.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredDoctors.map((doctor) => (
              <DoctorCard key={doctor._id} doctor={doctor} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
