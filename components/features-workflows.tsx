"use client";

import { useState } from "react";
import {
  ArrowUpRight, BellRing, BookOpen, CalendarCheck, ClipboardCheck, Landmark, WalletCards,
} from "lucide-react";
import { useSectionReveal } from "./use-section-reveal";

const journey = [
  { title: "At enrollment", description: "The office reviews an application and creates a student record.", icon: ClipboardCheck, target: "student-administration" },
  { title: "In the classroom", description: "Teachers use class schedules, mark attendance, and record results.", icon: CalendarCheck, target: "academics" },
  { title: "When families need updates", description: "Staff can share reminders and school announcements from the same workspace.", icon: BellRing, target: "communication-reports" },
];

const roles = [
  {
    label: "Office staff", icon: Landmark,
    title: "Keep the front office organized.",
    description: "Start with the records you handle every day, from new applications to school-wide updates.",
    links: [{ label: "Admissions and student records", target: "student-administration" }, { label: "School communication", target: "communication-reports" }],
  },
  {
    label: "Teachers", icon: BookOpen,
    title: "Plan classes and follow progress.",
    description: "Check the timetable, record attendance, and keep exam results together.",
    links: [{ label: "Attendance", target: "student-administration" }, { label: "Timetables and assessments", target: "academics" }],
  },
  {
    label: "Finance teams", icon: WalletCards,
    title: "See what’s billed, paid, and due.",
    description: "Follow fee workflows alongside staff and payroll records.",
    links: [{ label: "Fees and payroll", target: "finance-operations" }, { label: "Reports and analytics", target: "communication-reports" }],
  },
];

export function FeaturesJourney() {
  const { ref, revealed } = useSectionReveal();
  return (
    <section className="features-journey" ref={ref} data-revealed={revealed} aria-labelledby="features-journey-title">
      <div className="features-page-shell">
        <h2 id="features-journey-title">From enrollment to the classroom</h2>
        <ol className="features-journey-track">
          {journey.map(({ title, description, icon: Icon, target }) => (
            <li key={title}>
              <span className="features-journey-mark"><Icon size={24} aria-hidden="true" /></span>
              <h3><a href={`#${target}`}>{title}<ArrowUpRight size={16} aria-hidden="true" /></a></h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FeaturesRoleGuide() {
  const [selected, setSelected] = useState(0);
  const role = roles[selected];
  const RoleIcon = role.icon;
  return (
    <section className="features-role-guide" aria-labelledby="features-role-title">
      <div className="features-page-shell features-role-layout">
        <div>
          <h2 id="features-role-title">Find the tools for your team</h2>
          <div className="features-role-buttons" role="group" aria-label="Select a school team">
            {roles.map(({ label, icon: Icon }, index) => (
              <button key={label} type="button" aria-pressed={selected === index} aria-controls="features-role-panel" onClick={() => setSelected(index)}>
                <Icon size={19} aria-hidden="true" /> {label}
              </button>
            ))}
          </div>
        </div>
        <div className="features-role-panel" id="features-role-panel" aria-live="polite" data-role={selected}>
          <div className="features-role-mark" aria-hidden="true"><RoleIcon size={48} /></div>
          <div key={role.label} className="features-role-copy">
            <h3>{role.title}</h3>
            <p>{role.description}</p>
            <ul>{role.links.map(({ label, target }) => <li key={label}><a href={`#${target}`}>{label}<ArrowUpRight size={16} aria-hidden="true" /></a></li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
