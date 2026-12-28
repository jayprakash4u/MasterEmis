"use client";

import { ArrowUpRight, Send } from "lucide-react";
import type { FormEvent } from "react";
import { useSectionReveal } from "./use-section-reveal";

const inbox = "info@masteremis.com";
const institutionTypes = ["School", "College", "Montessori", "Tuition center", "Training institute", "University", "Other"];

function openDemoEmail(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const value = (name: string) => String(form.get(name) ?? "").trim();
  const body = [
    "Hello Masteremis team,",
    "",
    "I’d like to request a demo for my institution.",
    "",
    `Name: ${value("name")}`,
    `Work email: ${value("email")}`,
    `Institution: ${value("institution")}`,
    `Institution type: ${value("institutionType")}`,
    ...(value("phone") ? [`Phone: ${value("phone")}`] : []),
    ...(value("message") ? ["", "What we’d like to see:", value("message")] : []),
  ].join("\r\n");
  window.location.href = `mailto:${inbox}?subject=${encodeURIComponent("Masteremis demo request")}&body=${encodeURIComponent(body)}`;
}

export function DemoRequest() {
  const { ref, revealed } = useSectionReveal();
  return (
    <section className="demo-request" id="request-demo" ref={ref} data-revealed={revealed} aria-labelledby="demo-request-title">
      <div className="shell demo-request-layout">
        <div className="demo-request-lead">
          <header className="demo-request-copy">
            <h2 id="demo-request-title">See Masteremis in action.</h2>
            <p>Tell us how your institution works. We’ll walk through the tools that matter to your team, from admissions and attendance to fees and reporting.</p>
          </header>
          <div className="demo-request-visual">
            <a className="demo-dashboard-link" href="#device-views">
              <span className="demo-dashboard-frame"><span className="device-desktop-art" /></span>
              <span>Explore the dashboard preview <ArrowUpRight size={16} aria-hidden="true" /></span>
            </a>
          </div>
        </div>
        <form className="demo-request-form" action={`mailto:${inbox}`} method="post" encType="text/plain" onSubmit={openDemoEmail} aria-labelledby="demo-form-title">
          <h3 id="demo-form-title">Request a demo</h3>
          <div className="demo-request-fields">
            <label>Full name <input name="name" autoComplete="name" required maxLength={100} /></label>
            <label>Work email <input type="email" name="email" autoComplete="email" required maxLength={150} /></label>
            <label>Institution name <input name="institution" autoComplete="organization" required maxLength={150} /></label>
            <label>Institution type
              <select name="institutionType" defaultValue="" required>
                <option value="" disabled>Select a type</option>
                {institutionTypes.map(type => <option key={type}>{type}</option>)}
              </select>
            </label>
            <label className="demo-request-wide">Phone number <span>(optional)</span><input type="tel" name="phone" autoComplete="tel" maxLength={35} /></label>
            <label className="demo-request-wide">What would you like to see? <span>(optional)</span>
              <textarea name="message" rows={3} maxLength={600} />
            </label>
          </div>
          <button className="demo-request-submit" type="submit" aria-describedby="demo-email-note">Open email draft <Send size={16} aria-hidden="true" /></button>
          <p id="demo-email-note">Review and send the draft from your email app.</p>
          <a className="demo-email-link" href={`mailto:${inbox}`}>{inbox}</a>
        </form>
      </div>
    </section>
  );
}
