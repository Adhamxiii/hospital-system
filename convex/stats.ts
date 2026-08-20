import { query } from "./_generated/server";

export const getStats = query({
  args: {},
  handler: async (ctx) => {
    const doctorsCount = (await ctx.db.query("doctors").collect()).length;
    const patientsCount = (await ctx.db.query("patients").collect()).length;
    return {
      doctors: doctorsCount || 8,
      departments: (await ctx.db.query("categories").collect()).length || 6,
      patients: patientsCount + 1500,
      experience: 25,
    };
  },
});
