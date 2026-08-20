import { internalMutation } from "./_generated/server";

export const backfillPatientRole = internalMutation({
  args: {},
  handler: async (ctx) => {
    const records = await ctx.db.query("patients").collect();
    let patched = 0;

    for (const record of records) {
      if ("role" in record && record.role !== undefined) {
        continue;
      }

      await ctx.db.patch(record._id, { role: "guest" });
      patched += 1;
    }

    return { total: records.length, patched };
  },
});
