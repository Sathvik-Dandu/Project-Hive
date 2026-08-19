import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const optionalText = z.preprocess(
  (value) => (typeof value === "string" && value.trim() === "" ? undefined : value),
  z.string().trim().optional(),
);

const contactFormSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  college: optionalText,
  phone: z.string().trim().min(1, "Phone number is required"),
  email: z.preprocess(
    (value) => (typeof value === "string" && value.trim() === "" ? undefined : value),
    z.string().trim().email("Enter a valid email").optional(),
  ),
  projectName: z.string().trim().min(1, "Project name is required"),
  description: z.string().trim().min(1, "Description is required"),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

export const submitContactForm = createServerFn({ method: "POST" })
  .validator((input: ContactFormInput) => contactFormSchema.parse(input))
  .handler(async ({ data }) => {
    const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

    if (!webhookUrl) {
      throw new Error(
        "Google Sheets integration is not configured. Set GOOGLE_SHEETS_WEBHOOK_URL environment variable.",
      );
    }

    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          college: data.college ?? "Not provided",
          phone: data.phone,
          email: data.email ?? "Not provided",
          projectName: data.projectName,
          description: data.description
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit to Google Sheets. Check webhook URL.");
      }
    } catch (error) {
      console.error("Webhook error:", error);
      throw new Error("Failed to save your response. Please try again.");
    }

    return { ok: true } as const;
  });