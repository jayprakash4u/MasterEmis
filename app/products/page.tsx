import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, ClipboardCheck, GraduationCap, WalletCards } from "lucide-react";
import { DeviceDashboardPreview } from "../../components/device-showcase";
import { SiteHeader } from "../../components/site-header";
import { SiteFooter } from "../../components/site-footer";
import styles from "./products.module.css";

export const metadata: Metadata = {
  title: "Masteremis Products | Education ERP Workspace",
  description: "Explore the Masteremis education ERP on desktop, tablet, and mobile, and see how it supports your institution’s daily work.",
};

const callouts = [
  { label: "Student overview", icon: GraduationCap },
  { label: "Weekly calendar", icon: CalendarDays },
  { label: "Exam activity", icon: ClipboardCheck },
  { label: "Fees collected", icon: WalletCards },
];

export default function ProductsPage() {
  return (
    <div className={`hero-only-page ${styles.page}`}>
      <SiteHeader page="products" />
      <main id="top">
        <section className={styles.hero} aria-labelledby="products-title">
          <div className={`${styles.shell} ${styles.heroLayout}`}>
            <div>
              <p className={styles.label}>Masteremis · Mobile & tablet</p>
              <h1 id="products-title">The school day, <em>in view wherever you work.</em></h1>
              <p className={styles.lead}>See student activity, fee collections, upcoming exams, and the weekly calendar in a dashboard designed to fit smaller screens.</p>
              <div className={styles.actions}>
                <Link className={styles.primary} href="/#request-demo">Request a demo <ArrowUpRight size={17} aria-hidden="true" /></Link>
                <a className={styles.secondary} href="#education-erp">Explore the ERP <ArrowUpRight size={17} aria-hidden="true" /></a>
              </div>
            </div>
            <figure className={styles.mobileFigure}>
              <div className={styles.deviceScene}>
                <div className={styles.phone} data-device="mobile" role="img" aria-label="Illustrative mobile dashboard showing student count, fees, exams, staff, calendar, and timetable">
                  <div aria-hidden="true"><DeviceDashboardPreview /></div>
                </div>
                {callouts.map(({ label, icon: Icon }) => (
                  <span className={styles.callout} key={label}><Icon size={19} aria-hidden="true" />{label}</span>
                ))}
              </div>
              <figcaption>Illustrative dashboard with sample data</figcaption>
            </figure>
          </div>
        </section>

        <section className={`${styles.shell} ${styles.erp}`} id="education-erp" aria-labelledby="erp-title">
          <h2 id="erp-title">One ERP for the work behind education.</h2>
          <div>
            <p>Bring admissions, student records, academics, fees, and communication into one workspace for schools, colleges, and universities.</p>
            <Link className={styles.secondary} href="/modules">Browse the module directory <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </section>

        <section className={styles.desktop} id="desktop-workspace" aria-labelledby="desktop-title">
          <div className={`${styles.shell} ${styles.desktopLayout}`}>
            <div className={`device-frame ${styles.monitor}`}>
              <div className="device-desktop-art" role="img" aria-label="Masteremis desktop dashboard with school metrics, a weekly calendar, and a timetable" />
            </div>
            <div>
              <p className={styles.label}>Desktop workspace</p>
              <h2 id="desktop-title">More room to see the whole day.</h2>
              <p>View institutional activity side by side on the desktop dashboard, from active students and fees collected to the weekly calendar and timetable.</p>
              <Link className={styles.secondary} href="/features">See all features <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
