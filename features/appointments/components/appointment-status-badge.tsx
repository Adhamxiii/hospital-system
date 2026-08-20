import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { type AppointmentStatus, appointmentStatusLabel } from "../utils";

type AppointmentStatusBadgeProps = {
  status: AppointmentStatus;
  className?: string;
};

export function AppointmentStatusBadge({
  status,
  className,
}: AppointmentStatusBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "capitalize",
        status === "pending" &&
          "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400",
        status === "confirmed" &&
          "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
        status === "cancelled" &&
          "border-destructive/30 bg-destructive/10 text-destructive",
        className,
      )}
    >
      {appointmentStatusLabel(status)}
    </Badge>
  );
}
