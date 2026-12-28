"use client";

import { BookOpen, CalendarCheck, ClipboardList, GraduationCap, MessageSquare, WalletCards } from "lucide-react";
import { useSectionReveal } from "./use-section-reveal";

const benefits = [
  { icon: ClipboardList, title: "Admissions & enrollment", description: "Review applications and enroll accepted students." },
  { icon: CalendarCheck, title: "Attendance & timetables", description: "Record who’s present and check what’s scheduled next." },
  { icon: GraduationCap, title: "Exams & results", description: "Organize assessments and review student results." },
  { icon: WalletCards, title: "Billing & payments", description: "Track fee balances, payments, and outstanding bills." },
  { icon: MessageSquare, title: "Family communication", description: "Share school notices and reminders with families." },
  { icon: BookOpen, title: "Campus administration", description: "Keep staff, library, and transport records together." },
];

const workflow = [
  { icon: ClipboardList, title: "Enroll", detail: "Review an application and create a student record." },
  { icon: CalendarCheck, title: "Teach", detail: "Use that record for attendance, classes, and exams." },
  { icon: MessageSquare, title: "Keep in touch", detail: "Share results and school updates with families." },
];

export function SchoolDayBenefits() {
  const { ref, revealed } = useSectionReveal();
  return (
    <section className="school-day-benefits" ref={ref} data-revealed={revealed} aria-labelledby="school-day-title">
      <div className="shell">
        <div className="school-day-lead">
          <div className="school-day-copy">
            <h2 id="school-day-title">School operations, <span>connected.</span></h2>
            <p>Start with enrollment and keep the same student record in view through classes, assessments, and communication with families.</p>
          </div>
          <ol className="school-day-workflow" aria-label="Example student workflow">
            {workflow.map(({ icon: Icon, title, detail }) => (
              <li key={title}>
                <span className="school-day-workflow-icon"><Icon size={27} aria-hidden="true" /></span>
                <strong>{title}</strong>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
        </div>
        <ul className="school-day-layout">
          {benefits.map(({ icon: Icon, title, description }) => (
            <li key={title}><Icon size={23} aria-hidden="true" /><div><h3>{title}</h3><p>{description}</p></div></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
