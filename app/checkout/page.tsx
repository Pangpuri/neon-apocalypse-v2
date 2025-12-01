 "use client";

// Imports the necessary hook for component state management.
import React, { useState } from "react";
// Imports the router hook for navigation in Next.js (client components).
import { useRouter } from "next/navigation";
// Imports the custom hook to access cart state and functions.
import { useCart } from "@/context/CartContext";
// Imports the specific CSS module for styling the checkout page.
import "@/styles/Checkout.css";

// Defines the component for the Checkout page.
export default function CheckoutPage() {
  // 1. **Hooks and State Initialization**
  
  // Initializes the Next.js router for programmatic navigation.
  const router = useRouter();
  // Destructures cart data and functions from the custom context hook.
  const { items, totalItems, totalPrice, clear } = useCart();
  
  // State for customer information form (name, email, address).
  const [form, setForm] = useState({ name: "", email: "", address: "" });
  // State to manage the submission status of the form (prevents double clicking).
  const [submitting, setSubmitting] = useState(false);

  // 2. **Form Handlers**
  
  /**
   * @function handleChange
   * @description Handles changes to form inputs (text and textarea) and updates the 'form' state.
   * @param {React.ChangeEvent} e The change event from the input/textarea element.
   */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    // Uses the element's name attribute as the key and its value to update the state.
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /**
   * @function handleSubmit
   * @description Handles the form submission: validates data, simulates processing, 
   * prepares query parameters, and navigates to the payment page.
   * @param {React.FormEvent} e The form submit event.
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevents the default form submission (page reload).
    setSubmitting(true); // Sets the submission status to true.

    // mock delay: Simulates network latency or processing before proceeding.
    await new Promise((res) => setTimeout(res, 1200));

    setSubmitting(false); // Resets the submission status.

    // 3. **Prepare Navigation Data**
    
    // ✅ Creates query parameters for PaymentPage
    // Creates a URLSearchParams object to safely format data for the URL query string.
    const query = new URLSearchParams({
      name: form.name,
      email: form.email,
      address: form.address,
      total: totalPrice.toString(),
      currency: "USD",
      // Serializes the necessary item details (sku, name, quantity, price) into a JSON string.
      items: JSON.stringify(
        items.map((i) => ({
          sku: i.sku,
          name: i.name,
          quantity: i.quantity,
          price: i.price,
        }))
      ),
    });

    // 4. **Navigation and Cleanup**
    
    // ✅ Redirects to /payment page with receipt data
    // Redirects the user to the `/payment` page, appending the prepared query string.
    router.push(`/payment?${query.toString()}`);

    // Clears the cart after successfully moving the data to the payment step.
    // clear cart after redirecting to payment page
    clear();
  };

  // 5. **Component Rendering**
  return (
    <>
      {/* Background Layer (for full-screen styling/effects) */}
      <div className="checkout-bg" />

      {/* Content Layer (main page structure) */}
      <main className="checkout-page">
        <div className="checkout-content">
          <h1 className="checkout-title">Checkout</h1>

          {/* Conditional Rendering: Check if the cart is empty */}
          {!items.length ? (
            <p className="checkout-empty">Your cart is empty.</p>
          ) : (
            <div className="checkout-form-container">
              {/* Order Summary Section */}
              <div className="checkout-summary">
                <h2>Order Summary</h2>
                <ul>
                  {/* Maps through cart items to display item details */}
                  {items.map((item) => (
                    <li key={item.sku}>
                      {item.name} × {item.quantity} — $
                      {(item.price * item.quantity).toFixed(2)} {/* Calculates and formats subtotal */}
                    </li>
                  ))}
                </ul>
                {/* Displays the final total cost and item count */}
                <p className="checkout-total">
                  Total ({totalItems} items): ${totalPrice.toFixed(2)}
                </p>
              </div>

              {/* Customer Information Form */}
              <form className="checkout-form" onSubmit={handleSubmit}>
                <label>
                  Name :
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </label>
                <label>
                  Email :
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </label>
                <label>
                  Address and Phone
                  <textarea
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    required
                  />
                </label>

                {/* Submission Button */}
                <button type="submit" disabled={submitting}>
                  {/* Changes button text based on the 'submitting' state */}
                  {submitting ? "Processing..." : "Proceed to Payment"}
                </button>
              </form>
            </div>
          )}
        </div>
      </main>
    </>
  );
}