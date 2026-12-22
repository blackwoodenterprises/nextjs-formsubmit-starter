"use client";

import { useState, type FormEvent } from "react";
import { FORMSUBMIT_ENDPOINT } from "@/config";

type Status = { kind: "idle" | "sending" | "ok" | "err"; text: string };

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle", text: "" });
  const [renderedAt] = useState(() => Date.now());

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus({ kind: "sending", text: "Sending…" });
    const data = new FormData(form);
    data.set("_ts", String(renderedAt)); // FormSubmit's time-to-submit spam check
    try {
      const res = await fetch(FORMSUBMIT_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error?.message ?? "Something went wrong. Please try again.");
      form.reset();
      setStatus({ kind: "ok", text: "Thanks! Your message has been sent." });
    } catch (error) {
      setStatus({ kind: "err", text: (error as Error).message });
    }
  }

  return (
    // action + method keep the form working before hydration or without JavaScript.
    <form action={FORMSUBMIT_ENDPOINT} method="POST" onSubmit={onSubmit}>
      <label>
        Name <input type="text" name="name" autoComplete="name" required />
      </label>
      <label>
        Email <input type="email" name="email" autoComplete="email" required />
      </label>
      <label>
        Message <textarea name="message" rows={5} required />
      </label>

      <input type="hidden" name="_subject" value="New message from the website" />
      {/* Honeypot: bots fill it in, people never see it */}
      <input className="hp" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <button className="btn" type="submit" disabled={status.kind === "sending"}>
        Send message
      </button>
      <p className={`status ${status.kind === "ok" ? "ok" : status.kind === "err" ? "err" : ""}`} role="status" aria-live="polite">
        {status.text}
      </p>
    </form>
  );
}
