"use client";
import { useState } from "react";
import { email } from "@/app/_data/profile";

export function ContactForm() {
  const [draft, setDraft] = useState(false);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const fields = new FormData(event.currentTarget);
        const subject = encodeURIComponent(
          `Portfolio enquiry from ${fields.get("name")}`,
        );
        const body = encodeURIComponent(
          `${fields.get("message")}\n\n${fields.get("name")}\n${fields.get("email")}`,
        );
        window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
        setDraft(true);
      }}
      onChange={() => setDraft(false)}
    >
      <label>
        <span>Name</span>
        <input
          autoComplete="name"
          name="name"
          placeholder="Your name"
          required
        />
      </label>
      <label>
        <span>Email</span>
        <input
          autoComplete="email"
          name="email"
          type="email"
          placeholder="you@domain.com"
          required
        />
      </label>
      <label>
        <span>Message</span>
        <textarea
          name="message"
          rows={3}
          placeholder="Tell me about your backend or full-stack project..."
          required
        />
      </label>
      <div className="submit-row">
        <button type="submit" className="pill primary">
          Send Message
        </button>
        {draft && (
          <p role="status">
            Send the draft in your email app, or email me directly.
          </p>
        )}
      </div>
    </form>
  );
}
