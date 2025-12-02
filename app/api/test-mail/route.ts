// Imports the necessary module for creating API responses.
import { NextResponse } from "next/server";
// Imports the Resend library for email sending.
import { Resend } from "resend";

// Retrieves the API key from environment variables.
const RESEND_API_KEY = process.env.RESEND_API_KEY;

// Optional fallback: if no API key is provided, return error immediately.
if (!RESEND_API_KEY) {
  console.warn("Missing RESEND_API_KEY in environment variables");
}

// Initializes the Resend client using the API key.
const resend = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null;

/**
 * @function GET
 * @description Handles the GET request to send a test email using the Resend service.
 * This function is typically used to verify that the email service and API key are configured correctly.
 * @returns {Promise<NextResponse>} JSON response indicating success or failure of the email attempt.
 */
export async function GET() {
  // 1. **Check for Missing API Key**
  if (!resend) {
    return NextResponse.json(
      { success: false, error: "Missing RESEND_API_KEY" },
      { status: 500 }
    );
  }

  try {
    // 2. **Attempt to Send Email**
    const { data, error } = await resend.emails.send({
      from: "Neon Apocalypse <onboarding@resend.dev>", // ✅ Verified sender
      to: "test@gmail.com", // ✅ Replace with your own email
      subject: "🔧 Test Email via Resend",
      text: "This is a test of the email system from Neon Apocalypse API using Resend",
    });

    // 3. **Handle Resend API Error**
    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ success: false, error });
    }

    // 4. **Success Response**
    return NextResponse.json({ success: true, data });
  } catch (err) {
    // 5. **Handle Unexpected Catch Error**
    console.error("Resend API error:", err);
    return NextResponse.json(
      { success: false, error: "Failed to send test mail" },
      { status: 500 }
    );
  }
}
