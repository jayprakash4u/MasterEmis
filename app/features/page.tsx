import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { FeatureDirectory } from "../../components/feature-lab";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";

export const metadata: Metadata = {
  title: "School ERP Features | Masteremis",
  description: "Explore Masteremis tools for admissions, attendance, academics, fees, campus operations, and communication.",
};

export default function FeaturesPage() {
  return (
    <div className="hero-only-page features-page">
      <SiteHeader page="features" />
      <main id="top">
        <section className="features-page-hero" aria-labelledby="features-page-title">
          <div className="features-page-shell features-hero-layout">
            <div>
              <h1 id="features-page-title">From first enrollment to the <span>final report.</span></h1>
              <p>Explore how Masteremis helps your team manage students, academics, and daily operations in one workspace.</p>
              <div className="features-hero-actions">
                <Link className="features-demo-link" href="/#request-demo">Request a demo <ArrowUpRight size={17} aria-hidden="true" /></Link>
                <a className="features-hero-link" href="#module-directory">Browse ERP features <ArrowDown size={17} aria-hidden="true" /></a>
              </div>
            </div>
            <div className="features-page-visual">
              <Image src="/images/feature-hero-ink.jpg" alt="School administrator with a laptop, attendance checklist, and progress chart" fill preload sizes="(max-width: 760px) 90vw, 45vw" />
            </div>
          </div>
        </section>
        <FeatureDirectory />
      </main>
      <SiteFooter />
    </div>
  );
}
