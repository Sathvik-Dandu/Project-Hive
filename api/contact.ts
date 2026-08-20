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

function formatEmail(details: ContactDetails): string {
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
      text: formatEmail(details),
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
