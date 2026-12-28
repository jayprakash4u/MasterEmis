"use client";

import { ArrowUpRight } from "lucide-react";
import type { FormEvent } from "react";
import styles from "./contact.module.css";

function openInquiry(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const value = (name: string) => String(form.get(name) ?? "").trim();
  const topic = value("topic");
  const body = [
    "Hello Masteremis team,",
    "",
    value("message"),
    "",
    `Name: ${value("name")}`,
    `Email: ${value("email")}`,
    ...(value("institution") ? [`Institution: ${value("institution")}`] : []),
  ].join("\r\n");
  window.location.href = `mailto:info@masteremis.com?subject=${encodeURIComponent(`Masteremis inquiry · ${topic}`)}&body=${encodeURIComponent(body)}`;
}

export function ContactForm() {
  return (
    <form className={styles.form} action="mailto:info@masteremis.com" method="post" encType="text/plain" onSubmit={openInquiry} aria-labelledby="contact-form-title">
      <div>
        <h2 id="contact-form-title">Tell us how we can help.</h2>
        <p>Choose a topic and share a few details with our team.</p>
      </div>
      <div className={styles.fields}>
        <label>Full name<input name="name" autoComplete="name" required maxLength={100} /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={150} /></label>
        <label>Institution <span>(optional)</span><input name="institution" autoComplete="organization" maxLength={150} /></label>
        <label>Inquiry topic
          <select name="topic" defaultValue="" required>
            <option value="" disabled>Select a topic</option>
            <option>Product demo</option>
            <option>Plans and pricing</option>
            <option>Help with Masteremis</option>
            <option>General inquiry</option>
          </select>
        </label>
        <label className={styles.message}>Message<textarea name="message" rows={5} required maxLength={1000} /></label>
      </div>
      <div className={styles.submit}>
        <button type="submit" aria-describedby="contact-email-note">Open email draft <ArrowUpRight size={17} aria-hidden="true" /></button>
        <p id="contact-email-note">Review and send the draft in your email app.</p>
      </div>
    </form>
  );
}
