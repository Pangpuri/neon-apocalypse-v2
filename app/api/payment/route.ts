// app/api/payment/route.ts

// Imports necessary modules for the API route.
import { NextResponse } from "next/server";
// Library for sending emails using standard SMTP (e.g., Gmail).
import nodemailer from "nodemailer";
// Library for sending emails using the Resend service.
import { Resend } from "resend";

/**
 * @interface CartItem
 * @description Defines the structure for an individual item within the shopping cart.
 */
interface CartItem {
  sku: string; // Stock Keeping Unit (unique identifier for the product).
  name: string; // Name of the product.
  quantity: number; // Number of units ordered.
  price: number; // Price per unit.
}

/**
 * @interface CustomerInfo
 * @description Defines the structure for the customer's contact and shipping information.
 */
interface CustomerInfo {
  name: string; // Customer's full name.
  email: string; // Customer's email address.
  address: string; // Shipping address.
}

/**
 * @interface OrderPayload
 * @description Defines the expected structure of the JSON payload sent in the POST request body.
 */
interface OrderPayload {
  orderId: string; // Unique ID generated for the order before payment.
  items: CartItem[]; // Array of products in the order.
  total: number; // Total cost of the order.
  currency: string; // Currency used for the transaction (e.g., 'THB', 'USD').
  customer: CustomerInfo; // Customer's details.
}

/**
 * @function POST
 * @description Handles the payment confirmation and order processing logic.
 * This is the main handler for the Next.js API route.
 * @param {Request} req The incoming request object.
 * @returns {Promise<NextResponse>} JSON response indicating transaction status.
 */
export async function POST(req: Request) {
  try {
    // 1. **Parse Request Body and Destructure Data**
    const body: OrderPayload = await req.json();
    // Destructure properties from the parsed request body for easier access.
    const { orderId, items, total, currency, customer } = body;

    // 2. **Simulate Processing Time and Generate Transaction ID**
    // Simulates a payment gateway processing time (e.g., 1-second delay).
    await new Promise((resolve) => setTimeout(resolve, 1000));
    // Generates a simple transaction ID based on the current timestamp.
    const transactionId = `TX-${Date.now()}`;

    // 3. **Format Item List for Email**
    const itemList = items
      // Maps each cart item to a formatted string showing name, quantity, and subtotal.
      .map(
        (i: CartItem) =>
          `${i.name} × ${i.quantity} = ${(i.price * i.quantity).toFixed(2)} ${currency}`
      )
      // Joins the array of formatted strings into a single, newline-separated string.
      .join("\n");

    // 4. **Prepare Email Messages (Customer & Owner)**

    // Email content for the customer (Order Confirmation).
    const messageToCustomer = `Hello Khun ${customer.name},

Thank you for your order!

Order ID: ${orderId}
Transaction ID: ${transactionId}

Products:
${itemList}

Total: ${total} ${currency}

We will ship the goods to:
${customer.address}

— Neon Apocalypse`;

    // Email content for the shop owner (New Order Notification).
    const messageToOwner = `New order from ${customer.name} (${customer.email})
Order ID: ${orderId}
Transaction ID: ${transactionId}
Total: ${total} ${currency}`;

    // 5. **Email Sending Logic (Resend vs. Nodemailer)**
    
    // Checks the environment variable to switch between Resend and Nodemailer.
    // ✅ Switches mail system based on USE_RESEND
    if (process.env.USE_RESEND === "true") {
      // **A. Use Resend**
      // Initializes the Resend client with the API key from environment variables.
      const resend = new Resend(process.env.RESEND_API_KEY);

      // Sends the order confirmation email to the customer.
      await resend.emails.send({
        from: "Neon Apocalypse <onboarding@resend.dev>", // Sender email address (must be authorized by Resend).
        to: customer.email,
        subject: `Order Confirmation ${orderId}`,
        text: messageToCustomer,
      });

      // Sends the new order notification email to the shop owner.
      await resend.emails.send({
        from: "Neon Apocalypse <onboarding@resend.dev>",
        to: process.env.SHOP_OWNER_EMAIL!, // Shop owner's email address.
        subject: `New Order Received ${orderId}`,
        text: messageToOwner,
      });
    } else {
      // **B. Use Nodemailer (e.g., via Gmail SMTP)**
      // Creates a Nodemailer transporter using Gmail service and credentials.
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.MAIL_USER, // Sender email login (e.g., Gmail address).
          pass: process.env.MAIL_PASS, // Sender email password or App Password.
        },
      });

      // Sends the order confirmation email to the customer.
      await transporter.sendMail({
        from: `"Neon Apocalypse Store" <${process.env.MAIL_USER}>`,
        to: customer.email,
        subject: `Order Confirmation ${orderId}`,
        text: messageToCustomer,
      });

      // Sends the new order notification email to the shop owner.
      await transporter.sendMail({
        from: `"Neon Apocalypse Store" <${process.env.MAIL_USER}>`,
        to: process.env.SHOP_OWNER_EMAIL,
        subject: `New Order Received ${orderId}`,
        text: messageToOwner,
      });
    }

    // 6. **Successful Response**
    // Returns a 200 OK response with success status and transaction details.
    return NextResponse.json({
      success: true,
      transactionId,
      orderId,
    });
  } catch (err) {
    // 7. **Error Handling**
    // Logs the detailed error to the console for debugging.
    console.error("Payment API error:", err);
    // Returns a 500 Internal Server Error response.
    return NextResponse.json(
      { success: false, error: "Payment failed" },
      { status: 500 }
    );
  }
}