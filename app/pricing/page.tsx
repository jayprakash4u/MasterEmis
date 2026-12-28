import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Building2, Check, GraduationCap, Layers3 } from "lucide-react";
import { SiteHeader } from "../../components/site-header";
import { SiteFooter } from "../../components/site-footer";
import styles from "./pricing.module.css";

export const metadata: Metadata = {
  title: "Education ERP Pricing | Masteremis",
  description: "Compare Masteremis Starter, Growth, and Enterprise pricing for schools, colleges, and universities.",
};

const quoteBody = [
  "Hello Masteremis team,",
  "",
  "I’d like pricing for my institution.",
  "",
  "Institution name and type:",
  "Approximate student enrollment:",
  "Number of campuses:",
  "Modules or workflows we’d like to discuss:",
  "",
  "Thank you.",
].join("\r\n");

const quoteHref = `mailto:info@masteremis.com?subject=${encodeURIComponent("Masteremis pricing inquiry")}&body=${encodeURIComponent(quoteBody)}`;

const plans = [
  {
    name: "Starter",
    audience: "For small Montessori schools and tuition centers",
    price: "2,999",
    includes: ["Up to 150 students", "5 staff accounts", "Attendance and fees", "Email and SMS (500/month)", "Parent portal"],
  },
  {
    name: "Growth",
    audience: "For growing schools and colleges",
    price: "7,999",
    featured: true,
    includes: ["Up to 1,000 students", "Unlimited staff", "All modules included", "eSewa, Khalti, and Fonepay", "SMS (5,000/month)", "Hostel and transport", "Priority support"],
  },
  {
    name: "Enterprise",
    audience: "For universities and multi-campus institutions",
    includes: ["Unlimited students", "Multi-campus tenants", "Custom integrations", "Dedicated success manager", "SLA and audit logs", "On-premises option"],
  },
];

function trialHref(plan: string) {
  const subject = encodeURIComponent(`Masteremis ${plan} trial request`);
  const body = encodeURIComponent(`Hello Masteremis team,\r\n\r\nI’d like to request a trial of the ${plan} plan.\r\n\r\nInstitution name:\r\nApproximate student enrollment:\r\n`);
  return `mailto:info@masteremis.com?subject=${subject}&body=${body}`;
}

const quoteDetails = [
  { icon: Building2, title: "Your institution", text: "Tell us what kind of institution you run and how many campuses you manage." },
  { icon: GraduationCap, title: "Your enrollment", text: "Share an approximate student count so we can understand the size of your institution." },
  { icon: Layers3, title: "The tools you need", text: "Tell us which workflows you want to cover, from admissions and attendance to fees and reporting." },
];

export default function PricingPage() {
  return (
    <div className={`hero-only-page ${styles.page}`}>
      <SiteHeader page="pricing" />
      <main id="top">
        <section className={styles.hero} aria-labelledby="pricing-title">
          <div className={`${styles.shell} ${styles.heroLayout}`}>
            <div>
              <p className={styles.label}>Masteremis pricing</p>
              <h1 id="pricing-title">Choose a plan that fits <em>your institution.</em></h1>
              <p className={styles.lead}>Compare plans for smaller education centers, growing schools and colleges, and institutions with multiple campuses.</p>
              <div className={styles.actions}>
                <a className={styles.primary} href="#plans">Compare plans <ArrowDown size={17} aria-hidden="true" /></a>
                <Link className={styles.secondary} href="/#request-demo">Request a demo <ArrowUpRight size={17} aria-hidden="true" /></Link>
              </div>
            </div>
            <div className={styles.art}>
              <Image src="/images/module-finance-ink.jpg" alt="An education administrator reviewing a ledger beside a chart and calculator" fill preload sizes="(max-width: 760px) 86vw, 45vw" />
            </div>
          </div>
        </section>

        <section className={`${styles.shell} ${styles.plans}`} id="plans" aria-labelledby="plans-title">
          <header className={styles.planIntro}>
            <h2 id="plans-title">Compare Masteremis plans</h2>
            <p>Try Starter or Growth free for 30 days. No credit card or setup fees.</p>
          </header>
          <div className={styles.planGrid}>
            {plans.map(plan => (
              <article className={styles.plan} key={plan.name} data-featured={Boolean(plan.featured)}>
                <header>
                  <h3>{plan.name}</h3>
                  <p>{plan.audience}</p>
                </header>
                <p className={styles.planPrice}>
                  {plan.price ? <><span>NPR</span><strong>{plan.price}</strong><span>/ month</span></> : <strong>Custom</strong>}
                </p>
                <a className={styles.planAction} href={plan.price ? trialHref(plan.name) : quoteHref}>
                  {plan.price ? "Request a free trial" : "Contact sales"} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <ul>
                  {plan.includes.map(item => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className={`${styles.shell} ${styles.scope}`} aria-labelledby="scope-title">
          <header>
            <h2 id="scope-title">Requesting an Enterprise quote?</h2>
            <p>Start with these three details.</p>
          </header>
          <ul>
            {quoteDetails.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <Icon size={23} aria-hidden="true" />
                <div><h3>{title}</h3><p>{text}</p></div>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.explore} aria-labelledby="pricing-explore-title">
          <div className={styles.shell}>
            <h2 id="pricing-explore-title">Still deciding which modules you need?</h2>
            <Link className={styles.secondary} href="/modules">Browse the module directory <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
