"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [statusType, setStatusType] = useState("success");

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSending) return;

    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const payload = {
      name: form.get("name"),

      phone: form.get("phone"),
      company: form.get("company"),
      email: form.get("email"),
      country: form.get("country"),
      range: form.get("range"),
      message: form.get("message"),
      website: form.get("website"),
    };

    setIsSending(true);
    setStatus("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok)
        throw new Error(result.error || "Unable to send your enquiry.");

      setStatusType("success");
      setStatus(
        "Thank you! Your enquiry has been sent successfully. Our team will contact you soon.",
      );
      formElement.reset();
    } catch (error) {
      setStatusType("error");
      setStatus(error.message || "Something went wrong. Please try again.");
    } finally {
      setIsSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className="block">
        <span className="mb-2 block font-heading text-sm font-semibold">
          Your name *
        </span>
        <input
          className="form-control"
          name="name"
          autoComplete="name"
          maxLength={120}
          required
        />
      </label>
      <label className="block">
        <span className="mb-2 block font-heading text-sm font-semibold">
          Contact number *
        </span>
        <input
          className="form-control"
          type="tel"
          name="phone"
          autoComplete="tel"
          placeholder="+91 98765 43210"
          maxLength={20}
          required
        />
      </label>
      <label className="block">
        <span className="mb-2 block font-heading text-sm font-semibold">
          Hotel or company *
        </span>
        <input
          className="form-control"
          name="company"
          autoComplete="organization"
          maxLength={160}
          required
        />
      </label>

      <label className="block">
        <span className="mb-2 block font-heading text-sm font-semibold">
          Email address *
        </span>
        <input
          className="form-control"
          type="email"
          name="email"
          autoComplete="email"
          maxLength={254}
          required
        />
      </label>
      <label className="block">
        <span className="mb-2 block font-heading text-sm font-semibold">
          Destination country *
        </span>
        <input
          className="form-control"
          name="country"
          autoComplete="country-name"
          maxLength={100}
          required
        />
      </label>
      <label className="block sm:col-span-2">
        <span className="mb-2 block font-heading text-sm font-semibold">
          Product range
        </span>
        <select
          className="form-control"
          name="range"
          defaultValue="More than one range"
        >
          <option>Stainless steel</option>
          <option>Ceramic</option>
          <option>Biodegradable</option>
          <option>More than one range</option>
        </select>
      </label>
      <label className="block sm:col-span-2">
        <span className="mb-2 block font-heading text-sm font-semibold">
          Products and quantities *
        </span>
        <textarea
          className="form-control"
          name="message"
          rows={5}
          maxLength={5000}
          placeholder="Tell us what you need, estimated quantities and any specifications..."
          required
        />
      </label>
      {/* Honeypot field for basic spam protection. */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
      >
        <label>
          Leave this field empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="sm:col-span-2">
        <button type="submit" className="primary-btn" disabled={isSending}>
          {isSending ? "Sending..." : "Send enquiry"}{" "}
          <span className="ml-3">↗</span>
        </button>
        <p className="mt-3 text-xs text-muted">
          Your enquiry will be sent securely to our sales team. We will only use
          these details to respond to your request.
        </p>
        {status && (
          <p
            role="status"
            aria-live="polite"
            className={`mt-3 text-sm font-semibold ${statusType === "success" ? "text-forest" : "text-red-700"}`}
          >
            {status}
          </p>
        )}
      </div>
    </form>
  );
}
