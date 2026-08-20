import { v } from "convex/values";
import { internal } from "./_generated/api";
import { mutation, query } from "./_generated/server";

export const createAppointment = mutation({
  args: {
    department: v.string(),
    date: v.string(),
    notes: v.optional(v.string()),
    doctorId: v.optional(v.id("doctors")),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Unauthorized");
    }

    let patient = await ctx.db
      .query("patients")
      .withIndex("by_token", (q) =>
        q.eq("tokenIdentifier", identity.tokenIdentifier),
      )
      .first();

    if (!patient) {
      const id = await ctx.db.insert("patients", {
        name: identity.name || "User",
        email: identity.email || "",
        tokenIdentifier: identity.tokenIdentifier,
        role: "guest",
      });
      patient = await ctx.db.get(id);
    }
    if (!patient) throw new Error("Patient not found");

    const appointment = await ctx.db.insert("appointments", {
      department: args.department,
      doctorId: args.doctorId,
      patientId: patient._id,
      date: new Date(args.date).getTime().toString(),
      notes: args.notes || "",
      status: "pending",
    });
    return appointment;
  },
});

export const updateStatus = mutation({
  args: {
    appointmentId: v.id("appointments"),
    status: v.union(
      v.literal("pending"),
      v.literal("confirmed"),
      v.literal("cancelled"),
    ),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Unauthenticated");

    const appointment = await ctx.db.get(args.appointmentId);
    if (!appointment) throw new Error("Appointment not found");

    await ctx.db.patch(args.appointmentId, { status: args.status });

    if (args.status === "confirmed" && appointment.status !== "confirmed") {
      const patient = await ctx.db.get(appointment.patientId);
      const doctor = appointment.doctorId
        ? await ctx.db.get(appointment.doctorId)
        : null;

      if (patient && patient.email && doctor) {
        await ctx.scheduler.runAfter(
          0,
          internal.actions.sendAppointmentConfirmationEmail,
          {
            to: patient.email,
            patientName: patient.name,
            doctorName: doctor.name,
            date: new Date(appointment.date).toLocaleString(),
            appointmentId: appointment._id,
          },
        );
      }
    }
  },
});

export const getAppointments = query({
  args: {},
  handler: async (ctx) => {
    const appointments = await ctx.db
      .query("appointments")
      .order("desc")
      .collect();
    return Promise.all(
      appointments.map(async (appointment) => {
        const doctor = appointment.doctorId
          ? await ctx.db.get(appointment.doctorId)
          : null;
        const patient = await ctx.db.get(appointment.patientId);
        return {
          ...appointment,
          patient,
          doctor,
        };
      }),
    );
  },
});

export const getMyAppointments = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return null;
    }

    const patient = await ctx.db
      .query("patients")
      .withIndex("by_token", (q) =>
        q.eq("tokenIdentifier", identity.tokenIdentifier),
      )
      .unique();

    if (patient === null) {
      return [];
    }

    const appointments = await ctx.db
      .query("appointments")
      .withIndex("by_patient", (q) => q.eq("patientId", patient._id))
      .order("desc")
      .collect();

    return Promise.all(
      appointments.map(async (appointment) => ({
        ...appointment,
        doctor: appointment.doctorId
          ? await ctx.db.get(appointment.doctorId)
          : null,
      })),
    );
  },
});

export const cancelMyAppointment = mutation({
  args: {
    appointmentId: v.id("appointments"),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Unauthorized");
    }

    const patient = await ctx.db
      .query("patients")
      .withIndex("by_token", (q) =>
        q.eq("tokenIdentifier", identity.tokenIdentifier),
      )
      .unique();

    if (patient === null) {
      throw new Error("Patient not found");
    }

    const appointment = await ctx.db.get(args.appointmentId);
    if (!appointment || appointment.patientId !== patient._id) {
      throw new Error("Appointment not found");
    }

    if (appointment.status !== "pending") {
      throw new Error("Only pending appointments can be cancelled");
    }

    await ctx.db.patch(args.appointmentId, { status: "cancelled" });
  },
});
