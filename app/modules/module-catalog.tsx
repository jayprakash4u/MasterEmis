import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import styles from "./modules.module.css";

const catalog = [
  {
    name: "Administration",
    id: "administration",
    image: "/images/module-administration-ink.jpg",
    description: "Manage enrollment, attendance, staff, and campus operations.",
    items: [
      ["Admissions & registration", "admissions"], ["Student profiles", "records"], ["Guardians"],
      ["Class & section setup"], ["Class promotion"], ["Student attendance", "attendance"],
      ["Attendance devices"], ["Leave requests"], ["Employees & departments", "staff"],
      ["Staff attendance & duty roster"], ["Payroll", "payroll"], ["Hostel & rooms"],
      ["Gate pass"], ["Certificates"], ["Transportation", "transport"], ["Reports & analytics", "reports"],
    ],
  },
  {
    name: "Learning",
    id: "learning",
    image: "/images/module-learning-ink.jpg",
    description: "Organize class schedules and keep learning resources within reach.",
    items: [
      ["Timetable", "timetable"], ["Class subjects"], ["Homework & submissions"],
      ["Library catalogue", "library"], ["Book circulation"], ["E-resources"],
    ],
  },
  {
    name: "Assessment",
    id: "assessment",
    image: "/images/module-assessment-ink.jpg",
    description: "Run examinations and give staff a clear view of student results.",
    items: [
      ["Exam setup & grading", "exams"], ["Question bank"], ["Mark entry"], ["Admit cards"],
      ["Results & mark sheets", "results"], ["Board exams"], ["Exam analysis"],
    ],
  },
  {
    name: "Finance",
    id: "finance",
    image: "/images/module-finance-ink.jpg",
    description: "Track fees, payments, and institutional accounts.",
    items: [
      ["Fee structure", "fees"], ["Invoices & receipts"], ["Scholarships & discounts"], ["Dues & fines"],
      ["Vouchers & journal"], ["Ledgers & chart of accounts"], ["Balance sheet & cash flow"], ["Day book"],
    ],
  },
  {
    name: "Communication",
    id: "communication",
    image: "/images/module-communication-ink.jpg",
    description: "Keep staff, students, and families informed throughout the term.",
    items: [
      ["Notices", "communication"], ["Events & calendar"], ["In-app notifications"], ["Email"],
      ["Complaints"], ["Student, parent & teacher portals"],
    ],
  },
];

export function ModuleCatalog() {
  return (
    <>
      <nav className={styles.index} aria-label="Module categories">
        {catalog.map(({ id, name }) => (
          <a href={`#${id}`} key={id}>{name}<ArrowDown size={15} aria-hidden="true" /></a>
        ))}
      </nav>
      {catalog.map(({ id, name, image, description, items }) => (
        <section id={id} key={id} className={styles.story} aria-labelledby={`${id}-title`}>
          <div className={styles.storyIntro}>
            <h3 id={`${id}-title`}>{name}</h3>
            <p>{description}</p>
            <div className={styles.storyImage}>
              <Image src={image} alt="" fill sizes="(max-width: 700px) 92vw, 42vw" />
            </div>
          </div>
          <ul className={styles.moduleList}>
            {items.map(([label, preview]) => (
              <li key={label}>
                {preview ? (
                  <Link href={`/features#feature-${preview}`}>{label}<ArrowUpRight size={15} aria-hidden="true" /></Link>
                ) : <span>{label}</span>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
