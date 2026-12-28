"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, CalendarCheck, ClipboardList, GraduationCap, MessageSquare, WalletCards } from "lucide-react";
import { useSectionReveal } from "./use-section-reveal";

const benefits = [
  { icon: ClipboardList, title: "Admissions & enrollment", feature: "feature-admissions" },
  { icon: CalendarCheck, title: "Attendance & timetables", feature: "feature-attendance" },
  { icon: GraduationCap, title: "Exams & results", feature: "feature-exams" },
  { icon: WalletCards, title: "Billing & payments", feature: "feature-fees" },
  { icon: MessageSquare, title: "Family communication", feature: "feature-communication" },
  { icon: BookOpen, title: "Campus administration", feature: "finance-operations" },
];

export function SchoolDayBenefits() {
  const { ref, revealed } = useSectionReveal();

  return (
    <section className="school-day-benefits" ref={ref} data-revealed={revealed} aria-labelledby="school-day-title">
      <div className="shell">
        <header className="school-day-lead">
          <h2 id="school-day-title">School operations, <span>connected.</span></h2>
          <p>Follow the same student record from enrollment through class attendance, assessment, and updates to families.</p>
        </header>

        <figure className="school-day-journey">
          <div className="school-day-art">
            <Image
              src="/images/school-operations-journey.png"
              alt="A school admissions conversation, a classroom lesson, and a parent receiving an update"
              fill
              sizes="(max-width: 760px) 94vw, 82vw"
            />
          </div>
          <figcaption>
            <ol className="school-day-stages">
              <li>Enrollment</li>
              <li>In the classroom</li>
              <li>Family updates</li>
            </ol>
          </figcaption>
        </figure>

        <ul className="school-day-layout" aria-label="Explore school operations features">
          {benefits.map(({ icon: Icon, title, feature }) => (
            <li key={feature}>
              <Link href={`/features#${feature}`}>
                <Icon size={19} aria-hidden="true" /><span>{title}</span><ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
