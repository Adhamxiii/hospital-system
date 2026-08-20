"use client";

import { useQuery } from "convex/react";
import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { api } from "@/convex/_generated/api";
import { DoctorCard } from "@/features/doctors/components/doctor-card";

const TopDoctors = () => {
  const doctors = useQuery(api.doctors.getDoctors);
  const TopDoctors = doctors?.slice(0, 4) || [];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Top <span className="text-primary">Specialists</span>
            </h2>
            <p className="text-muted-foreground max-w-xl">
              Our team of experienced doctors is dedicated to providing the best
              possible care for you and your family.
            </p>
          </div>

          <Link href="/doctors">
            <Button variant="ghost" className="gap-2">
              View All Doctors <ArrowRightIcon className="w-4 h-4" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {doctors
            ? TopDoctors.map((doc) => <DoctorCard key={doc._id} doctor={doc} />)
            : Array(4)
                .fill(0)
                .map((_, i) => (
                  <div
                    key={`placeholder-${i.toString()}`}
                    className="h-[350px] rounded-x1 bg-card border border-bdrder animate-pulse"
                  />
                ))}
        </div>
      </div>
    </section>
  );
};

export default TopDoctors;
