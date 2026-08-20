import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  doctors: defineTable({
    name: v.string(),
    category: v.string(),
    image: v.string(),
    bio: v.string(),
    expertise: v.array(v.string()),
    experience: v.number(),
    location: v.string(),
    contact: v.string(),
  })
    .searchIndex("search_name", { searchField: "name" })
    .index("by_category", ["category"]),

  categories: defineTable({
    name: v.string(),
    icon: v.string(),
    description: v.string(),
  }).index("by_name", ["name"]),

  patients: defineTable({
    name: v.string(),
    email: v.string(),
    tokenIdentifier: v.string(),
    role: v.union(v.literal("guest"), v.literal("admin")),
  }).index("by_token", ["tokenIdentifier"]),

  appointments: defineTable({
    patientId: v.id("patients"),
    doctorId: v.optional(v.id("doctors")),
    department: v.string(),
    date: v.string(),
    status: v.union(
      v.literal("pending"),
      v.literal("confirmed"),
      v.literal("cancelled"),
    ),
    notes: v.string(),
  })
    .index("by_patient", ["patientId"])
    .index("by_doctor", ["doctorId"])
    .index("by_status", ["status"])
    .index("by_department", ["department"]),
});
