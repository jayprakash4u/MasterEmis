import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { educationSectors } from "../../../components/education-sector-data";
import { SiteHeader } from "../../../components/site-header";
import { SiteFooter } from "../../../components/site-footer";
import styles from "./solution.module.css";

const stories: Record<string, { headline: string; points: [string, string, string][] }> = {
  schools: {
    headline: "Keep the school day connected.",
    points: [["From application to enrollment", "Review applications and keep student profiles together as learners join your school.", "admissions"], ["See who’s in class", "Record daily attendance and check class schedules.", "attendance"], ["Keep families in the loop", "Share notices and reminders with the school community.", "communication"]],
  },
  colleges: {
    headline: "Give every faculty a clearer view of the term.",
    points: [["Coordinate teaching schedules", "Organize class and teacher timetables across faculties.", "timetable"], ["Prepare for examinations", "Coordinate exams and record grades as assessments are completed.", "exams"], ["Review academic progress", "Keep results organized for the teams reviewing student performance.", "results"]],
  },
  montessori: {
    headline: "Make room for early learning.",
    points: [["Welcome new families", "Organize applications and put each child’s profile within reach.", "admissions"], ["Keep daily routines organized", "Record attendance so staff can follow who’s present each day.", "attendance"], ["Stay in touch with families", "Share school notices and reminders with parents.", "communication"]],
  },
  "tuition-centers": {
    headline: "Stay organized as classes grow.",
    points: [["Plan lessons and sessions", "Keep class and teacher schedules together.", "timetable"], ["Follow learner progress", "Organize assessment results so staff can review progress.", "results"], ["Stay on top of fees", "See what’s billed, paid, and outstanding.", "fees"]],
  },
  "training-institutes": {
    headline: "Keep training programs on track.",
    points: [["Organize new intakes", "Review applications and maintain records for enrolled learners.", "admissions"], ["Coordinate instructors and classes", "Keep timetables visible as programs move through the term.", "timetable"], ["Record assessment outcomes", "Organize grades and results for review.", "results"]],
  },
  universities: {
    headline: "Bring academic and campus teams together.",
    points: [["Coordinate academic schedules", "Organize class and teacher timetables across departments.", "timetable"], ["Keep campus resources in view", "Manage library materials and borrowing records.", "library"], ["Review institutional activity", "Bring attendance, academic, and fee information into view with reports.", "reports"]],
  },
};

const examples: Record<string, { title: string; image: string; steps: string[] }> = {
  schools: { title: "A student’s first week", image: "school-operations-journey.png", steps: ["Review the application and create the student’s record at enrollment.", "Use the class timetable and record attendance as the student settles in.", "Share school notices and reminders with the family."] },
  colleges: { title: "From semester timetable to results", image: "module-assessment-ink.jpg", steps: ["Coordinate teaching schedules across faculties.", "Set up examinations and enter grades as assessments are marked.", "Review published results with the academic team."] },
  montessori: { title: "Welcoming a child and their family", image: "module-administration-ink.jpg", steps: ["Keep the child’s enrollment information together so staff can find it easily.", "Record attendance as the child gets used to the daily routine.", "Share reminders and upcoming school events with parents."] },
  "tuition-centers": { title: "Running the next batch of classes", image: "module-finance-ink.jpg", steps: ["Set class times and coordinate them with tutors’ schedules.", "Review assessment outcomes to see where learners need help.", "Check payments and outstanding balances before the next billing period."] },
  "training-institutes": { title: "Taking a cohort from intake to assessment", image: "module-learning-ink.jpg", steps: ["Organize applications and learner records for the incoming cohort.", "Plan sessions around instructor timetables.", "Record assessment results for the program team to review."] },
  universities: { title: "An operations review across departments", image: "about-school-records.jpg", steps: ["Review class schedules with academic departments.", "Check the library catalogue and borrowing activity with campus staff.", "Bring academic, attendance, and fee reports into the next operations review."] },
};

const teamGuides: Record<string, { roles: [string, string][]; demoFocus: string }> = {
  schools: {
    roles: [["School office", "Look up enrollment information and student records when families call or visit."], ["Teachers and coordinators", "Use attendance and assessment records to identify students who may need follow-up."], ["Finance team", "Review fees billed, payments received, and balances due before contacting families."]],
    demoFocus: "Bring a typical enrollment or attendance workflow. We can walk through how the front office and classroom would each use it.",
  },
  colleges: {
    roles: [["Academic office", "Coordinate classroom and instructor schedules as the semester timetable comes together."], ["Examination team", "Set up assessments, enter marks, and organize results for review."], ["Library team", "Manage the catalogue and see which materials are currently on loan."]],
    demoFocus: "Bring a sample semester timetable or examination cycle. We can use it to discuss how your faculties coordinate the term.",
  },
  montessori: {
    roles: [["Admissions team", "Keep children’s application and enrollment details available for staff who welcome new families."], ["Classroom educators", "Record attendance as part of the daily arrival routine."], ["Family liaison", "Share reminders about school days, events, and notices through the communication tools."]],
    demoFocus: "Tell us how you welcome new families and share routine updates. We can walk through enrollment, attendance, and parent communication.",
  },
  "tuition-centers": {
    roles: [["Center coordinator", "Keep class sessions and tutor schedules in view when planning the week."], ["Tutors", "Review student results before planning follow-up lessons."], ["Accounts team", "Check recorded payments and outstanding balances before following up on fees."]],
    demoFocus: "Bring a typical batch schedule and billing cycle. We can show how the timetable, progress records, and fee tools fit into that routine.",
  },
  "training-institutes": {
    roles: [["Enrollment team", "Review applications and keep learner records available when a new intake begins."], ["Program coordinators", "Use timetables to coordinate instructors and sessions."], ["Assessment team", "Record results and organize them for review at the end of a program."]],
    demoFocus: "Choose one upcoming cohort as an example. We can walk through its intake, session schedule, and assessment process.",
  },
  universities: {
    roles: [["Academic departments", "Coordinate instructor and class timetables and review results by academic activity."], ["Campus teams", "Keep library circulation and transport information organized for day-to-day operations."], ["Institutional leadership", "Use attendance, academic, and fee reports to prepare for operational reviews."]],
    demoFocus: "Tell us which departments or campuses you want to include and which information they need to review together.",
  },
};

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return educationSectors.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const sector = educationSectors.find(item => item.slug === slug);
  if (!sector) return {};
  return { title: `ERP for ${sector.title} | Masteremis`, description: sector.description };
}

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params;
  const index = educationSectors.findIndex(item => item.slug === slug);
  if (index < 0) notFound();
  const sector = educationSectors[index];
  const story = stories[slug];
  const example = examples[slug];
  const guide = teamGuides[slug];
  const demo = `mailto:info@masteremis.com?subject=${encodeURIComponent(`Masteremis demo for ${sector.title}`)}`;

  return (
    <div className={`hero-only-page ${styles.page}`}>
      <SiteHeader page="solutions" />
      <main id="top">
        <section className={styles.hero} data-sector={slug}>
          <div className={`${styles.shell} ${styles.split}`}>
            <div>
              <Link className={styles.back} href="/#solutions">All solutions / {sector.title}</Link>
              <h1>{story.headline}</h1>
              <p>{sector.description}</p>
              <div className={styles.actions}>
                <a className={styles.button} href={demo}>Request a demo <ArrowUpRight size={17} aria-hidden="true" /></a>
                <a className={styles.link} href="#workflows">Explore workflows</a>
              </div>
            </div>
            <div className={styles.art} aria-hidden="true" style={{ maskPosition: `${(index % 3) * 50}% ${index < 3 ? 0 : 100}%` }} />
          </div>
        </section>
        <section className={`${styles.shell} ${styles.work}`} id="workflows" aria-labelledby="workflow-title">
          <h2 id="workflow-title">What your team can do</h2>
          <ul>
            {story.points.map(([title, text, feature]) => (
              <li key={title}><Link href={`/features#feature-${feature}`}><span><strong>{title}</strong><span>{text}</span></span><ArrowUpRight size={19} aria-hidden="true" /></Link></li>
            ))}
          </ul>
        </section>
        <section className={styles.example} aria-labelledby="example-title">
          <div className={`${styles.shell} ${styles.split}`}>
            <div className={styles.exampleArt}>
              <Image src={`/images/${example.image}`} alt="" fill sizes="(max-width: 740px) 90vw, 45vw" />
            </div>
            <div>
              <p className={styles.exampleLabel}>Example workflow</p>
              <h2 id="example-title">{example.title}</h2>
              <ol>{example.steps.map(step => <li key={step}>{step}</li>)}</ol>
            </div>
          </div>
        </section>
        <section className={`${styles.shell} ${styles.teamGuide}`} aria-labelledby="teams-title">
          <h2 id="teams-title">How your teams use Masteremis</h2>
          <dl>
            {guide.roles.map(([role, detail]) => <div key={role}><dt>{role}</dt><dd>{detail}</dd></div>)}
          </dl>
        </section>
        <section className={`${styles.shell} ${styles.demoGuide}`} aria-labelledby="demo-guide-title">
          <div>
            <h2 id="demo-guide-title">What to bring to your demo</h2>
            <p>{guide.demoFocus}</p>
          </div>
          <a className={styles.button} href={demo}>Request a tailored demo <ArrowUpRight size={17} aria-hidden="true" /></a>
        </section>
        <nav className={`${styles.shell} ${styles.related}`} aria-label="Other education solutions">
          <h2>Explore other solutions</h2>
          {educationSectors.filter(item => item.slug !== slug).map(item => <Link key={item.slug} href={`/solutions/${item.slug}`}>{item.title} <ArrowUpRight size={14} aria-hidden="true" /></Link>)}
        </nav>
      </main>
      <SiteFooter />
    </div>
  );
}
