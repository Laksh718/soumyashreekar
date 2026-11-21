"use client";

import { useState } from "react";

const TOPICS = ["Prospective Ph.D.", "M.Tech / project", "Internship", "Collaboration", "Talk / media", "Other"];

/** Composes an email in the visitor's mail client. Needs no backend, so it suits static hosting. */
export default function ContactForm({ email, fallback }: { email: string; fallback: string }) {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");

  const subject = `[${topic}] ${name || "Enquiry"}`;
  const href = email
    ? `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`
    : fallback;

  return (
    <form
      className="cform mono"
      onSubmit={(e) => {
        e.preventDefault();
        window.open(href, email ? "_self" : "_blank");
      }}
    >
      <fieldset>
        <legend className="label">TOPIC</legend>
        <div className="chips">
          {TOPICS.map((t) => (
            <button type="button" key={t} className={`chip${topic === t ? " on" : ""}`} aria-pressed={topic === t} onClick={() => setTopic(t)}>
              {t.toUpperCase()}
            </button>
          ))}
        </div>
      </fieldset>
      <label>
        <span className="label">YOUR NAME</span>
        <input value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
      </label>
      <label>
        <span className="label">MESSAGE</span>
        <textarea rows={6} value={msg} onChange={(e) => setMsg(e.target.value)} required />
      </label>
      <p className="dim small">SUBJECT LINE: {subject.toUpperCase()}</p>
      <button type="submit" className="btn btn-accent">
        {email ? "OPEN IN MAIL →" : "MESSAGE ON LINKEDIN ↗"}
      </button>
    </form>
  );
}
