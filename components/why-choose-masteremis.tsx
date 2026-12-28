"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, CalendarCheck, FileText, WalletCards } from "lucide-react";
import { useSectionReveal } from "./use-section-reveal";

const benefits = [
  { label: "Admissions", detail: "Review an application and create a student record when the student enrolls.", icon: FileText },
  { label: "Attendance & results", detail: "Keep daily attendance and exam results together so teams can follow a student’s progress.", icon: CalendarCheck },
  { label: "Fee history", detail: "See fees billed, payments received, and the remaining balance in the same record.", icon: WalletCards },
];

export function WhyChooseMasteremis() {
  const { ref, revealed } = useSectionReveal();
  const [selected, setSelected] = useState(0);

  return (
    <section className="why-masteremis" id="about" ref={ref} data-revealed={revealed} aria-labelledby="why-masteremis-title">
      <div className="shell why-masteremis-layout">
        <header className="why-masteremis-copy">
          <p className="why-masteremis-label">Why choose Masteremis?</p>
          <h2 id="why-masteremis-title">Keep each student’s story together.</h2>
          <p className="why-masteremis-intro">From the first application to the latest exam result, your school teams can find the details they need in one student record.</p>
        </header>
        <div className="why-masteremis-art">
          <Image
            src="/images/home-why-connected.png"
            alt="A school administrator and teacher reviewing a student record together"
            fill
            sizes="(max-width: 760px) 92vw, (max-width: 1500px) 52vw, 750px"
          />
        </div>
        <div className="why-record-controls">
          <h3 id="why-record-title">Explore a student record</h3>
          <ul aria-labelledby="why-record-title">
            {benefits.map(({ label, icon: Icon }, index) => (
              <li key={label}>
                <button type="button" aria-pressed={selected === index} aria-controls="why-record-detail" onClick={() => setSelected(index)}>
                  <Icon size={17} aria-hidden="true" />
                  {label}
                </button>
              </li>
            ))}
          </ul>
          <p className="why-record-detail" id="why-record-detail" aria-live="polite">
            <ArrowRight size={17} aria-hidden="true" />
            <span>{benefits[selected].detail}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
