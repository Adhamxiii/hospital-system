import { api } from "@/convex/_generated/api";

export const doctorRequests = {
  list: api.doctors.getDoctors,
  categories: api.categories.getCategories,
  create: api.doctors.createDoctor,
} as const;
