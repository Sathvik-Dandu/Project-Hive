import type { IncomingMessage, ServerResponse } from "node:http";

type ContactPayload = {
  name?: unknown;
  collegeName?: unknown;
  phone?: unknown;
  email?: unknown;
  projectName?: unknown;
  description?: unknown;
};

type ContactDetails = {
  name: string;
  collegeName: string;
  phone: string;
  email: string;
  projectName: string;
  description: string;
};

const JSON_HEADERS = { "Content-Type": "application/json; charset=utf-8" };
const SUCCESS_MESSAGE = "Your project inquiry has been submitted successfully.";
const FAILURE_MESSAGE = "Unable to send your inquiry. Please try again.";
const RESEND_ENDPOINT = "https://api.resend.com/emails";

function sendJson(response: ServerResponse, status: number, body: object) {
  response.writeHead(status, JSON_HEADERS);
  response.end(JSON.stringify(body));
}

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function validatePayload(payload: ContactPayload): ContactDetails | null {
  const details = {
    name: asTrimmedString(payload.name),
    collegeName: asTrimmedString(payload.collegeName),
    phone: asTrimmedString(payload.phone),
    email: asTrimmedString(payload.email),
    projectName: asTrimmedString(payload.projectName),
    description: asTrimmedString(payload.description),
  };

  if (!details.name || !details.phone || !details.projectName || !details.description) {
    return null;
  }

  return details;
}

function isValidEmail(email: string): boolean {
  return /^\S+@\S+\.\S+$/.test(email);
}

async function readJsonBody(
  request: IncomingMessage & { body?: unknown },
): Promise<ContactPayload> {
  if (request.body && typeof request.body === "object") {
    return request.body as ContactPayload;
  }

  const chunks: Buffer[] = [];
  let size = 0;

  for await (const chunk of request) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += buffer.length;

    if (size > 100_000) {
      throw new Error("Request body too large");
    }

    chunks.push(buffer);
  }

  return JSON.parse(Buffer.concat(chunks).toString("utf8")) as ContactPayload;
}

function formatPlainTextEmail(details: ContactDetails): string {
  return `NEW PROJECT INQUIRY

Project Hive Website

--------------------------------

STUDENT DETAILS

Full Name:
${details.name}

College Name:
${details.collegeName || "Not provided"}

Phone Number:
${details.phone}

Email:
${details.email || "Not provided"}

--------------------------------

PROJECT DETAILS

Project Name:
${details.projectName}

Description / Abstract:

${details.description}

--------------------------------

Submitted through:
Project Hive Website`;
}

function formatHtmlEmail(details: ContactDetails): string {
  const emailText = details.email || "Not provided";
  const phoneText = details.phone || "Not provided";
  const collegeText = details.collegeName || "Not provided";
  const projectDescription = details.description || "Not provided";

  const emailLink = details.email ? `<a href="mailto:${details.email}" style="color:#d4a63a; text-decoration:none;">${details.email}</a>` : "Not provided";
  const phoneLink = details.phone ? `<a href="tel:${details.phone.replace(/\s+/g, "")}" style="color:#d4a63a; text-decoration:none;">${details.phone}</a>` : "Not provided";

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>New Project Inquiry - Project Hive</title>
  </head>
  <body style="margin:0; padding:0; background-color:#f3f3f1; font-family:Arial, Helvetica, sans-serif; color:#111111;">
    <div style="display:none; max-height:0; overflow:hidden; opacity:0; mso-hide:all;">
      You have received a new project inquiry through the Project Hive website.
    </div>

    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:#f3f3f1; margin:0; padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:650px; background-color:#ffffff; border:1px solid #e5e7eb; border-radius:12px; overflow:hidden;">
            <tr>
              <td style="background-color:#111111; padding:28px 32px 20px 32px; text-align:center;">
                <div style="font-size:11px; letter-spacing:2px; color:#d4a63a; font-weight:bold; text-transform:uppercase; margin-bottom:8px;">
                  PROJECT HIVE
                </div>
                <div style="font-size:28px; line-height:1.2; color:#ffffff; font-weight:bold; letter-spacing:0.5px;">
                  NEW PROJECT INQUIRY
                </div>
                <div style="font-size:12px; line-height:18px; letter-spacing:1.5px; color:#d4a63a; text-transform:uppercase; margin-top:10px;">
                  BUILD. RESEARCH. PRESENT. SUCCEED.
                </div>
              </td>
            </tr>

            <tr>
              <td style="padding:28px 32px 8px 32px;">
                <div style="font-size:15px; line-height:24px; color:#1f2937; margin:0;">
                  You have received a new project inquiry through the Project Hive website.
                </div>
              </td>
            </tr>

            <tr>
              <td style="padding:20px 32px 0 32px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:#fafafa; border:1px solid #e5e7eb; border-radius:10px; overflow:hidden;">
                  <tr>
                    <td style="padding:18px 20px 12px 20px; border-bottom:1px solid #e5e7eb;">
                      <div style="font-size:13px; line-height:18px; letter-spacing:1.2px; color:#111111; font-weight:bold; text-transform:uppercase;">
                        Student Details
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:18px 20px 20px 20px;">
                      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                        <tr>
                          <td valign="top" width="50%" style="padding:0 12px 16px 0;">
                            <div style="font-size:11px; line-height:16px; letter-spacing:1px; color:#6b7280; text-transform:uppercase; font-weight:bold; margin-bottom:6px;">Full Name</div>
                            <div style="font-size:15px; line-height:22px; color:#111111; font-weight:600;">${details.name}</div>
                          </td>
                          <td valign="top" width="50%" style="padding:0 0 16px 12px;">
                            <div style="font-size:11px; line-height:16px; letter-spacing:1px; color:#6b7280; text-transform:uppercase; font-weight:bold; margin-bottom:6px;">College Name</div>
                            <div style="font-size:15px; line-height:22px; color:#111111;">${collegeText}</div>
                          </td>
                        </tr>
                        <tr>
                          <td valign="top" width="50%" style="padding:0 12px 0 0;">
                            <div style="font-size:11px; line-height:16px; letter-spacing:1px; color:#6b7280; text-transform:uppercase; font-weight:bold; margin-bottom:6px;">Phone Number</div>
                            <div style="font-size:15px; line-height:22px; color:#111111;">${phoneLink}</div>
                          </td>
                          <td valign="top" width="50%" style="padding:0 0 0 12px;">
                            <div style="font-size:11px; line-height:16px; letter-spacing:1px; color:#6b7280; text-transform:uppercase; font-weight:bold; margin-bottom:6px;">Email</div>
                            <div style="font-size:15px; line-height:22px; color:#111111;">${emailLink}</div>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <tr>
              <td style="padding:22px 32px 0 32px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:#fafafa; border:1px solid #e5e7eb; border-radius:10px; overflow:hidden;">
                  <tr>
                    <td style="padding:18px 20px 12px 20px; border-bottom:1px solid #e5e7eb;">
                      <div style="font-size:13px; line-height:18px; letter-spacing:1.2px; color:#111111; font-weight:bold; text-transform:uppercase;">
                        Project Details
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:20px;">
                      <div style="font-size:11px; line-height:16px; letter-spacing:1px; color:#6b7280; text-transform:uppercase; font-weight:bold; margin-bottom:8px;">Project Name</div>
                      <div style="font-size:18px; line-height:26px; color:#111111; font-weight:700; margin-bottom:18px;">${details.projectName}</div>

                      <div style="font-size:11px; line-height:16px; letter-spacing:1px; color:#6b7280; text-transform:uppercase; font-weight:bold; margin-bottom:8px;">Description / Abstract</div>
                      <div style="font-size:15px; line-height:24px; color:#1f2937; background-color:#ffffff; border:1px solid #e5e7eb; border-radius:8px; padding:16px; white-space:pre-wrap;">${projectDescription}</div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <tr>
              <td style="padding:26px 32px 28px 32px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                  <tr>
                    <td align="center" style="padding-top:8px; border-top:1px solid #e5e7eb;">
                      <div style="font-size:12px; line-height:20px; color:#6b7280; margin-top:12px;">
                        This inquiry was submitted via the Project Hive website.
                      </div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <tr>
              <td style="background-color:#111111; padding:22px 32px; text-align:center;">
                <div style="font-size:18px; line-height:24px; color:#d4a63a; font-weight:bold; letter-spacing:0.7px; margin-bottom:6px;">
                  PROJECT HIVE
                </div>
                <div style="font-size:13px; line-height:20px; color:#f5f5f5; margin-bottom:6px;">
                  Your Project. Our Expertise.
                </div>
                <div style="font-size:12px; line-height:18px; color:#d4a63a; letter-spacing:0.8px; text-transform:uppercase;">
                  Build. Research. Present. Succeed.
                </div>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export default async function handler(
  request: IncomingMessage & { body?: unknown },
  response: ServerResponse,
) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    sendJson(response, 405, { success: false, message: "Method Not Allowed" });
    return;
  }

  try {
    const payload = await readJsonBody(request);
    const details = validatePayload(payload);

    if (!details) {
      sendJson(response, 400, { success: false, message: "Missing required fields." });
      return;
    }

    if (details.email && !isValidEmail(details.email)) {
      sendJson(response, 400, { success: false, message: "Invalid email format." });
      return;
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("Contact API is missing RESEND_API_KEY.");
      sendJson(response, 500, { success: false, message: FAILURE_MESSAGE });
      return;
    }

    const emailPayload = {
      // Resend's test sender is valid while no custom Project Hive domain is configured.
      from: "Project Hive <onboarding@resend.dev>",
      to: "projecthiveforus@gmail.com",
      subject: "New Project Inquiry - Project Hive",
      text: formatPlainTextEmail(details),
      html: formatHtmlEmail(details),
      ...(details.email ? { reply_to: details.email } : {}),
    };

    const resendResponse = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(emailPayload),
    });

    if (!resendResponse.ok) {
      console.error("Resend rejected contact email.", {
        status: resendResponse.status,
        response: await resendResponse.text(),
      });
      sendJson(response, 502, { success: false, message: FAILURE_MESSAGE });
      return;
    }

    sendJson(response, 200, { success: true, message: SUCCESS_MESSAGE });
  } catch (error) {
    console.error("Contact API request failed.", error);
    sendJson(response, 500, { success: false, message: FAILURE_MESSAGE });
  }
}
