import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";

const links = [
  {
    title: "Product",
    items: [
      { label: "Products", href: "/products" },
      { label: "ERP features", href: "/features" },
      { label: "Modules", href: "/modules" },
      { label: "Pricing", href: "/pricing" },
      { label: "Dashboard preview", href: "/#device-views" },
    ],
  },
  {
    title: "Masteremis",
    items: [
      { label: "About us", href: "/about" },
      { label: "Contact us", href: "/contact" },
      { label: "Education sectors", href: "/#solutions" },
      { label: "Why Masteremis?", href: "/#about" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="masteremis-footer">
      <div className="masteremis-footer-invitation">
        <div className="shell masteremis-footer-lead">
          <div>
            <h2>See how Masteremis fits your institution.</h2>
            <Link className="masteremis-footer-demo" href="/#request-demo">
              Request a demo <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <Image className="masteremis-footer-campus" src="/images/about-school-campus.jpg" alt="" width={758} height={502} sizes="(max-width: 650px) 60vw, 44vw" />
        </div>
      </div>

      <div className="shell">
        <div className="masteremis-footer-grid">
          <div className="masteremis-footer-brand">
            <Link href="/" aria-label="Masteremis home">
              <Image src="/images/masteremis-logo-original.png" alt="" width={1378} height={307} sizes="220px" />
            </Link>
            <p>Education ERP for schools, colleges, and universities.</p>
          </div>
          {links.map(({ title, items }) => (
            <nav className="masteremis-footer-nav" key={title} aria-label={title}>
              <h2>{title}</h2>
              <ul>{items.map(({ href, label }) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
            </nav>
          ))}
          <div className="masteremis-footer-contact">
            <h2>Get in touch</h2>
            <a className="masteremis-footer-email" href="mailto:info@masteremis.com">info@masteremis.com <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="masteremis-footer-bottom">
          <small>© {new Date().getFullYear()} Masteremis</small>
          <a href="#top">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
