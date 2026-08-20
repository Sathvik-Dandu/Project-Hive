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

  const emailLink = details.email ? `<a href="mailto:${details.email}" style="color:#c99b3d; text-decoration:none; font-weight:600;">${details.email}</a>` : "Not provided";
  const phoneLink = details.phone ? `<a href="tel:${details.phone.replace(/\s+/g, "")}" style="color:#c99b3d; text-decoration:none; font-weight:600;">${details.phone}</a>` : "Not provided";

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>New Project Inquiry - Project Hive</title>
  </head>
  <body style="margin:0; padding:0; background-color:#f3f0ea; font-family:Segoe UI, Arial, Helvetica, sans-serif; color:#171717;">
    <div style="display:none; max-height:0; overflow:hidden; opacity:0; mso-hide:all;">
      New project inquiry submitted through the Project Hive website.
    </div>

    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:#f3f0ea; margin:0; padding:36px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:680px; background-color:#ffffff; border:1px solid #e8dfd2; border-radius:16px; overflow:hidden;">
            <tr>
              <td style="background:linear-gradient(135deg, #171717 0%, #1f1f1f 100%); padding:30px 32px 26px 32px; text-align:center;">
                <div style="font-size:11px; line-height:16px; letter-spacing:3px; color:#d9b15d; font-weight:700; text-transform:uppercase; margin-bottom:10px;">
                  Project Hive
                </div>
                <div style="font-size:32px; line-height:1.2; color:#ffffff; font-weight:700; letter-spacing:0.8px;">
                  New Project Inquiry
                </div>
                <div style="font-size:12px; line-height:20px; letter-spacing:2px; color:#d9b15d; text-transform:uppercase; margin-top:12px;">
                  Strategy • Research • Delivery
                </div>
              </td>
            </tr>

            <tr>
              <td style="padding:26px 32px 8px 32px;">
                <div style="font-size:15px; line-height:26px; color:#3a3a3a; margin:0;">
                  You have received a new project inquiry from the Project Hive website. Review the details below to assess the opportunity.
                </div>
              </td>
            </tr>

            <tr>
              <td style="padding:20px 32px 0 32px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:#faf7f2; border:1px solid #e9e0d0; border-radius:12px; overflow:hidden;">
                  <tr>
                    <td style="padding:18px 20px 14px 20px; border-bottom:1px solid #e9e0d0; background-color:#f7f1e6;">
                      <div style="font-size:12px; line-height:18px; letter-spacing:1.7px; color:#171717; font-weight:700; text-transform:uppercase;">
                        Contact Details
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:18px 20px 20px 20px;">
                      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                        <tr>
                          <td valign="top" width="50%" style="padding:0 12px 16px 0;">
                            <div style="font-size:10px; line-height:16px; letter-spacing:1.5px; color:#6b6b6b; text-transform:uppercase; font-weight:700; margin-bottom:6px;">Full Name</div>
                            <div style="font-size:16px; line-height:24px; color:#171717; font-weight:700;">${details.name}</div>
                          </td>
                          <td valign="top" width="50%" style="padding:0 0 16px 12px;">
                            <div style="font-size:10px; line-height:16px; letter-spacing:1.5px; color:#6b6b6b; text-transform:uppercase; font-weight:700; margin-bottom:6px;">College</div>
                            <div style="font-size:16px; line-height:24px; color:#171717;">${collegeText}</div>
                          </td>
                        </tr>
                        <tr>
                          <td valign="top" width="50%" style="padding:0 12px 0 0;">
                            <div style="font-size:10px; line-height:16px; letter-spacing:1.5px; color:#6b6b6b; text-transform:uppercase; font-weight:700; margin-bottom:6px;">Phone</div>
                            <div style="font-size:15px; line-height:22px; color:#171717;">${phoneLink}</div>
                          </td>
                          <td valign="top" width="50%" style="padding:0 0 0 12px;">
                            <div style="font-size:10px; line-height:16px; letter-spacing:1.5px; color:#6b6b6b; text-transform:uppercase; font-weight:700; margin-bottom:6px;">Email</div>
                            <div style="font-size:15px; line-height:22px; color:#171717;">${emailLink}</div>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <tr>
              <td style="padding:24px 32px 0 32px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:#faf7f2; border:1px solid #e9e0d0; border-radius:12px; overflow:hidden;">
                  <tr>
                    <td style="padding:18px 20px 14px 20px; border-bottom:1px solid #e9e0d0; background-color:#f7f1e6;">
                      <div style="font-size:12px; line-height:18px; letter-spacing:1.7px; color:#171717; font-weight:700; text-transform:uppercase;">
                        Project Overview
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:20px;">
                      <div style="font-size:10px; line-height:16px; letter-spacing:1.5px; color:#6b6b6b; text-transform:uppercase; font-weight:700; margin-bottom:8px;">Project Name</div>
                      <div style="font-size:22px; line-height:30px; color:#171717; font-weight:700; margin-bottom:20px;">${details.projectName}</div>

                      <div style="font-size:10px; line-height:16px; letter-spacing:1.5px; color:#6b6b6b; text-transform:uppercase; font-weight:700; margin-bottom:8px;">Description / Abstract</div>
                      <div style="font-size:15px; line-height:26px; color:#2e2e2e; background-color:#ffffff; border:1px solid #e8dfd2; border-radius:10px; padding:18px; white-space:pre-wrap;">${projectDescription}</div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <tr>
              <td style="padding:24px 32px 30px 32px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                  <tr>
                    <td align="center" style="padding-top:16px; border-top:1px solid #e9e0d0;">
                      <div style="font-size:12px; line-height:20px; color:#666666; margin-top:10px;">
                        Submitted via the Project Hive website.
                      </div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <tr>
              <td style="background:linear-gradient(135deg, #111111 0%, #1d1d1d 100%); padding:22px 32px; text-align:center;">
                <div style="font-size:15px; line-height:18px; letter-spacing:2px; color:#d9b15d; font-weight:700; text-transform:uppercase; margin-bottom:6px;">
                  Project Hive
                </div>
                <div style="font-size:12px; line-height:20px; color:#eceae5;">
                  Your Project. Our Expertise.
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

    const fromEmail = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";

    const emailPayload = {
      from: `Project Hive <${fromEmail}>`,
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
