import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SiteHeader } from "../../components/site-header";
import { SiteFooter } from "../../components/site-footer";
import { ModuleCatalog } from "./module-catalog";
import styles from "./modules.module.css";

export const metadata: Metadata = {
  title: "Education ERP Modules | Masteremis",
  description: "Explore Masteremis ERP modules for student administration, academics, finance, and campus operations.",
};

export default function ModulesPage() {
  return (
    <div className={`hero-only-page ${styles.page}`}>
      <SiteHeader page="modules" />
      <main id="top">
        <section className={styles.hero} aria-labelledby="modules-title">
          <div className={`${styles.shell} ${styles.heroLayout}`}>
            <div>
              <p className={styles.eyebrow}>Masteremis ERP modules</p>
              <h1 id="modules-title">Manage your institution as <em>one connected whole.</em></h1>
              <p className={styles.lead}>Bring student records, teaching, finance, and campus operations together in one ERP for schools, colleges, and universities.</p>
              <div className={styles.actions}>
                <Link className={styles.primary} href="/#request-demo">Request a Demo <ArrowUpRight size={17} aria-hidden="true" /></Link>
                <a className={styles.secondary} href="#explore-modules">Explore Modules <ArrowDown size={17} aria-hidden="true" /></a>
              </div>
            </div>
            <figure className={styles.product}>
              <div className={styles.screen}>
                <Image src="/images/device-desktop-reference.webp" alt="Masteremis dashboard showing student, fee, and exam summaries alongside the weekly calendar" width={1672} height={941} preload sizes="(max-width: 850px) 90vw, 52vw" />
              </div>
              <figcaption>Masteremis desktop preview</figcaption>
            </figure>
          </div>
        </section>

        <section className={`${styles.shell} ${styles.overview}`} id="explore-modules" aria-labelledby="module-overview-title">
          <div className={styles.overviewHeader}>
            <h2 id="module-overview-title">ERP module directory</h2>
            <p>Explore what Masteremis supports across your institution.</p>
          </div>
          <ModuleCatalog />
        </section>

        <section className={styles.cta} aria-labelledby="modules-demo-title">
          <div className={styles.shell}>
            <div>
              <h2 id="modules-demo-title">Ready to Simplify Your Institution&apos;s Management?</h2>
              <p>Tell us what your team handles each day. We’ll walk you through the modules that fit.</p>
            </div>
            <Link className={styles.primary} href="/#request-demo">Request a Personalized Demo <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
