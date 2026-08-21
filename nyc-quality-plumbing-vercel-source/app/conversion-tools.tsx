"use client";

import { FormEvent, useState } from "react";

export function EstimateForm() {
  const [status, setStatus] = useState<"idle" | "ready">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const phone = String(form.get("phone") ?? "").trim();
    const issue = String(form.get("issue") ?? "").trim();
    const message = [
      "Hi NYC Quality Plumbing, I’d like to request a free estimate.",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Issue: ${issue}`,
    ].join("\n");

    setStatus("ready");
    window.location.href = `sms:+13322220135?body=${encodeURIComponent(message)}`;
  }

  return (
    <form className="estimate-form" onSubmit={handleSubmit}>
      <div className="field-group">
        <label htmlFor="estimate-name">Name</label>
        <input id="estimate-name" name="name" type="text" autoComplete="name" placeholder="Your name" required />
      </div>
      <div className="field-group">
        <label htmlFor="estimate-phone">Phone</label>
        <input id="estimate-phone" name="phone" type="tel" autoComplete="tel" placeholder="Your best number" required />
      </div>
      <div className="field-group field-wide">
        <label htmlFor="estimate-issue">Brief issue description</label>
        <textarea id="estimate-issue" name="issue" rows={4} placeholder="Tell us what you’re seeing, hearing, or experiencing" required />
      </div>
      <div className="estimate-submit field-wide">
        <button type="submit">Send estimate request <span aria-hidden="true">↗</span></button>
        <p>{status === "ready" ? "Your message is ready to send." : "Opens your messaging app with the details ready to send."}</p>
      </div>
    </form>
  );
}

export function WebsiteRating() {
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null);

  function rate(value: "yes" | "no") {
    setAnswer(value);
    try {
      window.localStorage.setItem("nyc-quality-plumbing-site-rating", value);
    } catch {
      // The acknowledgement still works if device storage is unavailable.
    }
  }

  return (
    <div className="site-rating" aria-live="polite">
      {answer ? (
        <p>Thanks for the feedback.</p>
      ) : (
        <>
          <span>Was this website helpful?</span>
          <button type="button" onClick={() => rate("yes")}>Yes</button>
          <button type="button" onClick={() => rate("no")}>Not yet</button>
        </>
      )}
    </div>
  );
}
