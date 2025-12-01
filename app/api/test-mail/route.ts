// app/api/test-mail/route.ts

// Imports the necessary module for creating API responses.
import { NextResponse } from "next/server";
// Imports the Resend library for email sending.
import { Resend } from "resend";

// Initializes the Resend client globally using the API key from environment variables.
const resend = new Resend(process.env.RESEND_API_KEY);

/**
 * @function GET
 * @description Handles the GET request to send a test email using the Resend service.
 * This function is typically used to verify that the email service and API key are configured correctly.
 * @returns {Promise<NextResponse>} JSON response indicating success or failure of the email attempt.
 */
export async function GET() {
  try {
    // 1. **Attempt to Send Email**
    // Calls the Resend API to send a single test email.
    const { data, error } = await resend.emails.send({
      from: "Neon Apocalypse <onboarding@resend.dev>", // The verified sender address on Resend.
      to: "test@gmail.com", // Destination email address for the test. // ✅ Use your own email here
      subject: "🔧 Test Email via Resend", // Subject line for the test email.
      text: "This is a test of the email system from Neon Apocalypse API using Resend", // Plain text body of the email. (Translated from Thai)
    });

    // 2. **Handle Resend API Error**
    if (error) {
      // Logs the specific error returned by the Resend API.
      console.error("Resend error:", error);
      // Returns a JSON response with the failure status and the Resend error object.
      return NextResponse.json({ success: false, error });
    }

    // 3. **Success Response**
    // Returns a 200 OK response with success status and the data object from Resend (e.g., email ID).
    return NextResponse.json({ success: true, data });
  } catch (err) {
    // 4. **Handle Unexpected Catch Error**
    // Logs any unexpected application or network error during the process.
    console.error("Resend API error:", err);
    // Returns a 500 Internal Server Error response.
    return NextResponse.json(
      { success: false, error: "Failed to send test mail" },
      { status: 500 }
    );
  }
}