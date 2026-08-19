export const config = {
  runtime: "edge",
};

export default async function handler(request: Request) {
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ success: false, message: "Method Not Allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const body = await request.json().catch(() => ({}));

    // Basic validation
    const { name, collegeName, phone, email, projectName, description } = body;

    if (!name || !phone || !projectName || !description) {
      return new Response(
        JSON.stringify({ success: false, message: "Missing required fields." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    if (email && !/^\S+@\S+\.\S+$/.test(email)) {
      return new Response(
        JSON.stringify({ success: false, message: "Invalid email format." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Use process.env or process.env directly depending on the environment, Vercel edge supports process.env
    // or we can use generic fallback for Cloudflare/Vite if needed. 
    // Usually Vercel edge injects process.env
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      const errorMsg = "Server configuration error: RESEND_API_KEY is missing.";
      console.error(errorMsg);
      // In development/production, we log it, but the user requested: 
      // "During development, log the complete non-secret error response to the browser console"
      // We will return the error directly in the response so the frontend can log it.
      return new Response(
        JSON.stringify({
          success: false,
          message: "Unable to submit your inquiry. Please try again.",
          error: errorMsg
        }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    const emailText = `NEW PROJECT INQUIRY\n\nProject Hive Website\n\n--------------------------------\n\nSTUDENT DETAILS\n\nFull Name:\n${name}\n\nCollege Name:\n${collegeName || "Not provided"}\n\nPhone Number:\n${phone}\n\nEmail:\n${email || "Not provided"}\n\n--------------------------------\n\nPROJECT DETAILS\n\nProject Name:\n${projectName}\n\nDescription / Abstract:\n\n${description}\n\n--------------------------------\n\nSubmitted through:\nProject Hive Website`;

    const payload: any = {
      from: "Project Hive <onboarding@resend.dev>",
      to: "projecthiveforus@gmail.com",
      subject: "New Project Inquiry - Project Hive",
      text: emailText,
    };

    if (email && email.trim() !== "") {
      payload.reply_to = email;
    }

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!resendResponse.ok) {
      const errorText = await resendResponse.text();
      console.error("Resend API error:", errorText);
      return new Response(
        JSON.stringify({
          success: false,
          message: "Something went wrong while submitting your inquiry. Please try again.",
          error: `Resend API Error: ${resendResponse.status} ${errorText}`
        }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: "Your project inquiry has been submitted successfully.",
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error: any) {
    console.error("Contact API error:", error);
    return new Response(
      JSON.stringify({
        success: false,
        message: "Something went wrong while submitting your inquiry. Please try again.",
        error: error.message || String(error)
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
