import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { SiteHeader } from "../../components/site-header";
import { SiteFooter } from "../../components/site-footer";
import { ContactForm } from "./contact-form";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact Masteremis | Education ERP",
  description: "Get in touch with Masteremis about demos, pricing, or questions about the education ERP.",
};

export default function ContactPage() {
  return (
    <div className={`hero-only-page ${styles.page}`}>
      <SiteHeader page="contact" />
      <main id="top" className={styles.main}>
        <section className={styles.contactDetails} aria-labelledby="contact-title">
          <h1 id="contact-title">Contact Masteremis</h1>
          <dl className={styles.detailGrid}>
            <div>
              <dt><Mail size={18} aria-hidden="true" /> Email</dt>
              <dd>
                <a href="mailto:support@meropathshala.com">support@meropathshala.com</a>
                <a href="mailto:sales@meropathshala.com">sales@meropathshala.com</a>
              </dd>
            </div>
            <div>
              <dt><Phone size={18} aria-hidden="true" /> Phone</dt>
              <dd>
                <a href="tel:+97712345678">+977 1-234-5678</a>
                <a href="tel:+97712345679">+977 1-234-5679</a>
              </dd>
            </div>
            <div>
              <dt><MapPin size={18} aria-hidden="true" /> Office</dt>
              <dd><address>Kathmandu, Nepal<br />Near Ratna Park<br />Postal code 44600</address></dd>
            </div>
            <div>
              <dt><Clock size={18} aria-hidden="true" /> Business hours</dt>
              <dd>Sunday–Friday, 10:00 AM–6:00 PM NPT<br />Saturday closed</dd>
            </div>
          </dl>
        </section>
        <div className={styles.shell}>
          <section className={styles.intro} aria-labelledby="contact-intro-title">
            <h2 id="contact-intro-title">Let’s talk about <em>your institution.</em></h2>
            <p className={styles.lead}>Ask about Masteremis, explore what fits your school, or get help with your workspace.</p>
            <a className={styles.email} href="mailto:info@masteremis.com">
              <Mail size={19} aria-hidden="true" />info@masteremis.com <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <div className={styles.art}>
              <Image src="/images/module-communication-ink.jpg" alt="" fill sizes="(max-width: 770px) 80vw, 35vw" />
            </div>
          </section>
          <ContactForm />
        </div>
        <div className={styles.quickLinks} aria-label="Explore other ways to get started">
          <Link href="/#request-demo">Book a product demo <ArrowUpRight size={17} aria-hidden="true" /></Link>
          <Link href="/pricing">Compare plans <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
