"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialInterest = searchParams.get("interest") ?? "";
  const [interest, setInterest] = useState(initialInterest);
  const [statusMessage, setStatusMessage] = useState("");

  function handleEnquirySubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const content = [
      "ROBOMINDS ENQUIRY",
      "Name: " + String(formData.get("name") ?? ""),
      "Email: " + String(formData.get("email") ?? ""),
      "Interest: " + String(formData.get("interest") ?? ""),
      "Message: " + String(formData.get("message") ?? ""),
    ].join("\n");

    const url = URL.createObjectURL(new Blob([content], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "robominds-enquiry.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatusMessage("Enquiry prepared as a local text file. It has not been sent.");
  }

  return (
    <form id="enquiry" onSubmit={handleEnquirySubmit}>
      <div className="fields">
        <label>
          Full name
          <input name="name" autoComplete="name" required placeholder="Your name" />
        </label>
        <label>
          Email address
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
          />
        </label>
      </div>
      <label>
        I&apos;m interested in
        <select
          name="interest"
          id="interest"
          required
          value={interest}
          onChange={(e) => setInterest(e.target.value)}
        >
          <option value="">Select an enquiry type</option>
          <option>Student internship</option>
          <option>College partnership</option>
          <option>Engineering project</option>
          <option>Workshop or training</option>
          <option>Other enquiry</option>
        </select>
      </label>
      <label>
        Message
        <textarea
          name="message"
          required
          placeholder="Tell us what you would like to explore"
        />
      </label>
      <button className="btn" type="submit">
        Prepare Enquiry ↓
      </button>
      <p className="form-note">
        Demo only: prepares a local text file. No information is transmitted or stored by a server.
      </p>
      <p className="status" id="status" role="status">
        {statusMessage}
      </p>
    </form>
  );
}
