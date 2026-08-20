import { Award, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Doc } from "@/convex/_generated/dataModel";

type DoctorCardProps = {
  doctor: Doc<"doctors">;
};

export function DoctorCard({ doctor }: DoctorCardProps) {
  const extraExpertise = Math.max(doctor.expertise.length - 3, 0);

  return (
    <Card className="h-full gap-0 py-0 pt-0 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/5 hover:ring-primary/30">
      <div className="relative aspect-4/3 overflow-hidden">
        <Image
          src={doctor.image}
          alt={doctor.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover/card:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/15 to-transparent" />
        <Badge
          variant="secondary"
          className="absolute top-3 left-3 bg-background/90 text-foreground backdrop-blur-sm"
        >
          {doctor.category}
        </Badge>
        <div className="absolute right-3 bottom-3 left-3 flex items-center gap-1.5 text-white">
          <Award className="size-4 shrink-0" />
          <span className="text-sm font-medium">
            {doctor.experience}+ years experience
          </span>
        </div>
      </div>

      <CardHeader className="pt-4">
        <CardTitle className="truncate text-lg font-semibold">
          {doctor.name}
        </CardTitle>
        <CardDescription className="flex items-center gap-1">
          <MapPin className="size-3.5 shrink-0 text-primary" />
          <span className="truncate">{doctor.location}</span>
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-3">
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {doctor.bio}
        </p>
        <div className="flex flex-wrap gap-1">
          {doctor.expertise.slice(0, 3).map((skill) => (
            <Badge
              key={skill}
              variant="outline"
              className="border-primary/20 text-xs text-muted-foreground"
            >
              {skill}
            </Badge>
          ))}
          {extraExpertise > 0 ? (
            <Badge
              variant="outline"
              className="border-primary/20 text-xs text-muted-foreground"
            >
              +{extraExpertise}
            </Badge>
          ) : null}
        </div>
      </CardContent>

      <CardFooter>
        <Button
          variant="outline"
          className="w-full"
          render={<Link href={`/doctors/${doctor._id}`} />}
        >
          View Profile
        </Button>
      </CardFooter>
    </Card>
  );
}
