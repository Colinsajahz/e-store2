"use client";

import { useState } from "react";
import { ArrowRight, Mail } from "lucide-react";

export default function FooterNewsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email.trim()) return;

    // Connect this form to your newsletter API later.
    setSubmitted(true);
    setEmail("");
  }

  return (
    <div>
      <h3 className="text-sm font-bold text-white">
        Subscribe to Our Newsletter
      </h3>

      <p className="mt-3 text-sm leading-6 text-gray-400">
        Get updates about new products, special offers and exclusive deals.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-5 flex overflow-hidden rounded-md border border-gray-700 bg-gray-800"
      >
        <label htmlFor="footer-email" className="sr-only">
          Your email address
        </label>

        <div className="flex flex-1 items-center gap-2 px-3">
          <Mail size={17} className="shrink-0 text-gray-400" />

          <input
            id="footer-email"
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setSubmitted(false);
            }}
            placeholder="Enter your email"
            required
            className="min-w-0 flex-1 bg-transparent py-3 text-sm text-white outline-none placeholder:text-gray-500"
          />
        </div>

        <button
          type="submit"
          aria-label="Subscribe"
          className="flex items-center justify-center bg-green-600 px-4 text-white transition hover:bg-green-700"
        >
          <ArrowRight size={19} />
        </button>
      </form>

      {submitted && (
        <p className="mt-3 text-xs text-green-400">
          Thank you for subscribing!
        </p>
      )}
    </div>
  );
}