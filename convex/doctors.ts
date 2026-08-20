import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const getDoctorsByCategory = query({
  args: {
    category: v.string(),
  },
  handler: async (ctx, args) => {
    const doctors = await ctx.db
      .query("doctors")
      .withIndex("by_category", (q) => q.eq("category", args.category))
      .collect();
    return doctors;
  },
});

export const getDoctors = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("doctors").collect();
  },
});

export const getDoctorById = query({
  args: {
    id: v.id("doctors"),
  },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const createDoctor = mutation({
  args: {
    name: v.string(),
    category: v.string(),
    image: v.string(),
    bio: v.string(),
    expertise: v.array(v.string()),
    experience: v.number(),
    location: v.string(),
    contact: v.string(),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Unauthorized");
    }

    const user = await ctx.db
      .query("patients")
      .withIndex("by_token", (q) =>
        q.eq("tokenIdentifier", identity.tokenIdentifier),
      )
      .unique();

    if (user === null || user.role !== "admin") {
      throw new Error("Forbidden");
    }

    const category = await ctx.db
      .query("categories")
      .withIndex("by_name", (q) => q.eq("name", args.category))
      .unique();

    if (category === null) {
      throw new Error("Category not found");
    }

    return await ctx.db.insert("doctors", args);
  },
});
