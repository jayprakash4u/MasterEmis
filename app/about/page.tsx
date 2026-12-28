import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SiteHeader } from "../../components/site-header";
import { SiteFooter } from "../../components/site-footer";
import { AboutArt, AboutMark } from "./illustrations";
import { AboutMotion } from "./about-motion";
import styles from "./about.module.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "About Masteremis | Simpler School Management",
  description: "Learn why Masteremis brings student records, academics, finance, and communication together for education teams.",
};

const principles = [
  { title: "Simplicity", text: "Make everyday tasks easy to understand and easy to repeat.", art: "forms" },
  { title: "Connection", text: "Help people across the school work from the information they need.", art: "connect" },
  { title: "Efficiency", text: "Organize routine work so teams can spend less time chasing details.", art: "calendar" },
  { title: "Progress", text: "Give institutions a clearer view of what’s working and what needs attention.", art: "growth" },
] as const;

const capabilities = [
  { title: "The student record, in context", text: "Follow applications through enrollment and keep student profiles and academic history together.", art: "forms", href: "/features#feature-records" },
  { title: "A clearer view of daily operations", text: "Review attendance, results, and fee activity to see where your team needs to follow up.", art: "report", href: "/features#feature-reports" },
  { title: "Updates for the school community", text: "Share institutional updates with staff, students, and families.", art: "message", href: "/features#feature-communication" },
] as const;

const community = [
  ["Administrators", "Keep admissions, student records, and fee activity organized."],
  ["Teachers", "Coordinate schedules and record attendance and grades."],
  ["Students", "Keep up with school updates and academic activity."],
  ["Parents", "Stay informed about school updates that affect their families."],
];

const goals = [
  ["Make common tasks easier", "Keep refining everyday workflows for busy school teams."],
  ["Bring more context to decisions", "Make institutional information easier to review and act on."],
  ["Learn from how schools work", "Use feedback from education teams to guide future improvements."],
];

const commitments = [
  ["Usability", "Favor clear language and workflows people can learn quickly."],
  ["Responsible information handling", "Treat the information schools entrust to the platform with care."],
  ["Reliability", "Prioritize a consistent experience for day-to-day work."],
  ["Continuous improvement", "Use feedback to guide what we refine next."],
];

function Decoration({ wave = false }: { wave?: boolean }) {
  return (
    <svg className={styles.decor} viewBox="0 0 360 250" aria-hidden="true" fill="none">
      {wave ? <path fill="currentColor" d="M195 0h165v250H65c-25-54 22-95 78-111 66-19 88-81 52-139Z" /> :
        <g fill="currentColor">{Array.from({ length: 48 }, (_, index) => <circle key={index} cx={145 + (index % 8) * 23} cy={22 + Math.floor(index / 8) * 24} r="2.7" />)}</g>}
    </svg>
  );
}

export default function AboutPage() {
  return (
    <div className={`hero-only-page ${styles.page} ${jakarta.className}`}>
      <SiteHeader page="about" />
      <main id="top">
        <section className={styles.hero} aria-labelledby="about-title">
          <Decoration wave />
          <div className={`${styles.shell} ${styles.split}`}>
            <div>
              <p className={styles.label}>About Masteremis</p>
              <h1 id="about-title">Making School Management Simpler. <em>Making Education Better.</em></h1>
              <p className={styles.lead}>Masteremis brings the work of school offices and classrooms together so education teams can manage each day with clarity.</p>
              <div className={styles.actions}>
                <a className={styles.primary} href="#our-story">Explore Our Story <ArrowDown size={18} aria-hidden="true" /></a>
                <Link className={styles.outline} href="/modules">Discover Our Platform <ArrowUpRight size={18} aria-hidden="true" /></Link>
              </div>
            </div>
            <AboutMotion><AboutArt scene="community" label="A school administrator holding a laptop beside a teacher" /></AboutMotion>
          </div>
        </section>

        <section id="our-story" className={`${styles.shell} ${styles.split} ${styles.section}`} aria-labelledby="story-title">
          <AboutMotion><AboutArt scene="workflow" label="School staff organizing records beside a digital dashboard" /></AboutMotion>
          <div>
            <p className={styles.label}>Our story</p>
            <h2 id="story-title">A Better Way to Bring Schools Together.</h2>
            <p>Masteremis exists to make the everyday work of education easier to coordinate. A student’s application, attendance, results, and fees all tell part of the same story. The platform gives school teams a place to work with that information together.</p>
            <p>That same purpose shapes the product today, from organizing student records to sharing updates with families.</p>
          </div>
        </section>

        <section className={styles.problem} aria-labelledby="problem-title">
          <div className={`${styles.shell} ${styles.section}`}>
            <p className={styles.label}>The challenge</p>
            <h2 id="problem-title">School Management Shouldn’t Be Complicated.</h2>
            <div className={styles.comparison}>
              <div><AboutMark kind="forms" /><h3>When work is scattered</h3><p>Manual records take time to maintain, and updates are harder to find when teams rely on separate files and conversations.</p></div>
              <span className={styles.compareArrow} aria-hidden="true">→</span>
              <div><AboutMark kind="connect" /><h3>When work comes together</h3><p>Keep student information organized, coordinate recurring tasks, and share updates through the same platform.</p></div>
            </div>
          </div>
        </section>

        <section className={`${styles.shell} ${styles.section} ${styles.purpose}`} aria-label="Vision and mission">
          <div className={styles.split}>
            <div>
              <p className={styles.label}>Our vision</p>
              <h2>A Smarter Future for Every School.</h2>
              <p>We envision schools where the people supporting a student have the information they need to work together. Teachers can follow attendance and academic progress, administrators can see what needs attention, and families can stay informed about school life.</p>
              <p>Whether an institution serves one campus or several, we want its teams to make everyday decisions with a clear picture of what’s happening and more time to act on it.</p>
            </div>
            <AboutMotion><AboutArt scene="campus" label="Architectural illustration of a school campus" /></AboutMotion>
          </div>
          <div className={styles.split}>
            <AboutMotion><AboutArt scene="people" label="Members of the school community connected through one platform" /></AboutMotion>
            <div>
              <p className={styles.label}>Our mission</p>
              <h2>Simplifying the Work Behind Great Education.</h2>
              <p>We build tools that bring admissions, student records, attendance, results, fees, and communication into one workspace. Our aim is to make routine tasks easier to coordinate across the front office, classroom, and finance team.</p>
              <p>We use feedback from education teams to guide what we improve, with a focus on making common tasks easy to learn and information easy to find. That gives staff more time to support students and teachers.</p>
            </div>
          </div>
        </section>

        <section className={styles.philosophy} aria-labelledby="philosophy-title">
          <Decoration />
          <div className={`${styles.shell} ${styles.section}`}>
            <p className={styles.label}>Our philosophy</p>
            <h2 id="philosophy-title">Technology Should Make Things Easier, Not Harder.</h2>
            <ul className={styles.principles}>
              {principles.map(({ title, text, art }) => <li key={title}><AboutMark kind={art} /><h3>{title}</h3><p>{text}</p></li>)}
            </ul>
          </div>
        </section>

        <section className={`${styles.shell} ${styles.section}`} aria-labelledby="different-title">
          <p className={styles.label}>What makes Masteremis different</p>
          <h2 id="different-title">Designed Around the Real Needs of Schools.</h2>
          <div className={styles.capabilities}>
            {capabilities.map(({ title, text, art, href }) => (
              <article key={title}><AboutMark kind={art} /><div><h3>{title}</h3><p>{text}</p><Link className={styles.textLink} href={href}>See the feature <ArrowUpRight size={16} aria-hidden="true" /></Link></div></article>
            ))}
          </div>
        </section>

        <section className={styles.people} aria-labelledby="people-title">
          <div className={`${styles.shell} ${styles.section} ${styles.split}`}>
            <div>
              <p className={styles.label}>The education community</p>
              <h2 id="people-title">Education Is About People. So Are We.</h2>
              <dl className={styles.peopleList}>{community.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
            </div>
            <AboutMotion><AboutArt scene="people" label="A teacher, student, and parent in conversation" /></AboutMotion>
          </div>
        </section>

        <section className={`${styles.shell} ${styles.section}`} aria-labelledby="journey-title">
          <p className={styles.label}>Our journey · Future goals</p>
          <h2 id="journey-title">Growing With the Needs of Education.</h2>
          <ol className={styles.timeline}>{goals.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
        </section>

        <section className={styles.commitment} aria-labelledby="commitment-title">
          <div className={`${styles.shell} ${styles.section} ${styles.split}`}>
            <AboutMotion><AboutArt scene="trust" label="People caring for information in a shared digital platform" /></AboutMotion>
            <div>
              <p className={styles.label}>Our commitment</p>
              <h2 id="commitment-title">Built With Purpose. Improving With Every Step.</h2>
              <dl className={styles.peopleList}>{commitments.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
            </div>
          </div>
        </section>

        <section className={styles.closing} aria-labelledby="about-demo-title">
          <Decoration wave /><Decoration />
          <div className={`${styles.shell} ${styles.section} ${styles.split}`}>
            <div>
              <h2 id="about-demo-title">Let’s Make School Management Better, Together.</h2>
              <p>Discover how Masteremis can help bring your school’s everyday operations into one organized digital experience.</p>
              <div className={styles.actions}>
                <Link className={styles.teal} href="/#request-demo">Request a Demo <ArrowUpRight size={18} aria-hidden="true" /></Link>
                <Link className={styles.ghost} href="/features">Explore Features <ArrowUpRight size={18} aria-hidden="true" /></Link>
              </div>
            </div>
            <AboutArt scene="campus" />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
