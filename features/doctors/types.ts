import type { z } from "zod";

import type { createDoctorSchema } from "./schema";

export type CreateDoctorFormValues = z.infer<typeof createDoctorSchema>;
