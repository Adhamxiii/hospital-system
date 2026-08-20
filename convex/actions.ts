import { v } from "convex/values";
import { Resend } from "resend";
import { internalAction } from "./_generated/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendAppointmentConfirmationEmail = internalAction({
  args: {
    to: v.string(),
    patientName: v.string(),
    doctorName: v.string(),
    date: v.string(),
    appointmentId: v.string(),
  },
  handler: async (ctx, args) => {
    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY is not set");
    }
    try {
      await resend.emails.send({
        from: "MedCare Appointment Confirmation <onboarding@resend.dev>",
        to: args.to,
        subject: "Appointment Confirmation - MedCare Hospital",
        html: `
            <h1>Appointment Confirmed</h1>
            <p>Dear ${args.patientName},</p>
            <p>Your appointment with <strong>Dr. ${args.doctorName}</strong> has been confirmed .< /p>
            <p>Please arrive 15 minutes early .< /p>
            <p><strong>Date & Time :< /strong> ${args.date}</p>
            <p>Reference ID: ${args.appointmentId}</p>
            <br/>
            <p>Best regards,<br/>MedCare Hospital Team</p>
        `,
      });
      console.log(
        `Appointment confirmation email sent successfully to ${args.to}`
      );
    } catch (error) {
      console.error("Error sending appointment confirmation email", error);
    }
  },
});
