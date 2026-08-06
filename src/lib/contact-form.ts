import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { CONTACT } from "@/lib/site-data";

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

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildMessageBody(data: ContactFormInput) {
  return [
    `Name: ${data.name}`,
    `College: ${data.college ?? "Not provided"}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email ?? "Not provided"}`,
    `Project Name: ${data.projectName}`,
    "",
    "Description:",
    data.description,
  ].join("\n");
}

export const submitContactForm = createServerFn({ method: "POST" })
  .validator((input: ContactFormInput) => contactFormSchema.parse(input))
  .handler(async ({ data }) => {
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT ?? "587");
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const fromAddress = process.env.SMTP_FROM ?? smtpUser;
    const recipient = process.env.CONTACT_RECEIVER_EMAIL ?? CONTACT.email;

    if (!smtpHost || !smtpUser || !smtpPass || !fromAddress) {
      throw new Error(
        "Email is not configured yet. Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS and SMTP_FROM.",
      );
    }

    const nodemailer = await import("nodemailer");
    const transport = nodemailer.default.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const subject = `New Project Hive inquiry from ${data.name}`;
    const text = buildMessageBody(data);
    const html = `
      <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #111827;">
        <h2 style="margin: 0 0 16px;">New Project Hive inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
        <p><strong>College:</strong> ${escapeHtml(data.college ?? "Not provided")}</p>
        <p><strong>Phone:</strong> ${escapeHtml(data.phone)}</p>
        <p><strong>Email:</strong> ${escapeHtml(data.email ?? "Not provided")}</p>
        <p><strong>Project Name:</strong> ${escapeHtml(data.projectName)}</p>
        <p><strong>Description:</strong></p>
        <p style="white-space: pre-wrap;">${escapeHtml(data.description)}</p>
      </div>
    `;

    await transport.sendMail({
      from: `Project Hive Contact Form <${fromAddress}>`,
      to: recipient,
      replyTo: data.email || undefined,
      subject,
      text,
      html,
    });

    return { ok: true } as const;
  });