import { Award, MapPin, Phone, Stethoscope } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { parseExpertise } from "../schema";
import type { CreateDoctorFormValues } from "../types";

type DoctorPreviewCardProps = {
  values: CreateDoctorFormValues;
  imageIsValid: boolean;
};

export function DoctorPreviewCard({
  values,
  imageIsValid,
}: DoctorPreviewCardProps) {
  const name = values.name.trim() || "Doctor name";
  const category = values.category.trim() || "Department";
  const location = values.location.trim() || "Location";
  const bio = values.bio.trim() || "Biography will appear here as you type.";
  const contact = values.contact.trim();
  const expertise = parseExpertise(values.expertise);
  const extraExpertise = Math.max(expertise.length - 3, 0);
  const experienceYears = /^\d+$/.test(values.experience.trim())
    ? Number(values.experience)
    : null;

  return (
    <Card className="h-full gap-0 py-0 pt-0 shadow-sm">
      <div className="relative aspect-4/3 overflow-hidden bg-muted">
        {imageIsValid ? (
          // biome-ignore lint/performance/noImgElement: preview URLs are user-supplied and not limited to the image CDN allowlist
          <img
            src={values.image}
            alt={name}
            className="absolute inset-0 size-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-muted-foreground">
            <Stethoscope className="size-10" aria-hidden="true" />
            <span className="text-xs">Portrait URL preview</span>
          </div>
        )}
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/15 to-transparent" />
        <Badge
          variant="secondary"
          className="absolute top-3 left-3 bg-background/90 text-foreground backdrop-blur-sm"
        >
          {category}
        </Badge>
        <div className="absolute right-3 bottom-3 left-3 flex items-center gap-1.5 text-white">
          <Award className="size-4 shrink-0" aria-hidden="true" />
          <span className="text-sm font-medium">
            {experienceYears === null
              ? "Experience"
              : `${experienceYears}+ years experience`}
          </span>
        </div>
      </div>

      <CardHeader className="pt-4">
        <CardTitle className="truncate text-lg font-semibold">{name}</CardTitle>
        <CardDescription className="flex items-center gap-1">
          <MapPin
            className="size-3.5 shrink-0 text-primary"
            aria-hidden="true"
          />
          <span className="truncate">{location}</span>
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-3">
        <p className="line-clamp-3 text-sm text-muted-foreground">{bio}</p>
        {contact ? (
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Phone
              className="size-3.5 shrink-0 text-primary"
              aria-hidden="true"
            />
            <span className="truncate">{contact}</span>
          </p>
        ) : null}
        <div className="flex flex-wrap gap-1">
          {expertise.length === 0 ? (
            <Badge
              variant="outline"
              className="border-primary/20 text-xs text-muted-foreground"
            >
              Expertise
            </Badge>
          ) : (
            expertise.slice(0, 3).map((skill) => (
              <Badge
                key={skill}
                variant="outline"
                className="border-primary/20 text-xs text-muted-foreground"
              >
                {skill}
              </Badge>
            ))
          )}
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
        <p className="w-full text-center text-xs text-muted-foreground">
          Updates as you fill the form
        </p>
      </CardFooter>
    </Card>
  );
}
