"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, LayoutGrid, Menu, Monitor, PanelsTopLeft, ReceiptText, Smartphone, X } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from "react";
import { educationSectors } from "./education-sector-data";

const productLinks = [
  {
    title: "Masteremis workspace",
    links: [
      { title: "Education ERP", detail: "See how Masteremis connects your institution’s daily work.", href: "/products#education-erp", icon: PanelsTopLeft },
      { title: "Mobile & tablet", detail: "Preview the dashboard on smaller screens.", href: "/products", icon: Smartphone },
      { title: "Desktop workspace", detail: "See the school overview on a larger screen.", href: "/products#desktop-workspace", icon: Monitor },
    ],
  },
  {
    title: "Explore the product",
    links: [
      { title: "Module directory", detail: "Browse tools for academics, administration, and finance.", href: "/modules", icon: LayoutGrid },
      { title: "Pricing", detail: "Request a quote for your institution.", href: "/pricing", icon: ReceiptText },
    ],
  },
];

export function SiteHeader({ page }: { page: "home" | "features" | "modules" | "about" | "pricing" | "products" | "contact" }) {
  const [open, setOpen] = useState(false);
  const products = useRef<HTMLDetailsElement>(null);
  const solutions = useRef<HTMLDetailsElement>(null);
  const homeSection = (id: string) => `${page === "home" ? "" : "/"}#${id}`;
  const close = () => {
    setOpen(false);
    if (products.current) products.current.open = false;
    if (solutions.current) solutions.current.open = false;
  };
  const handleDropdownKey = (event: KeyboardEvent<HTMLDetailsElement>) => {
    if (event.key !== "Escape" || !event.currentTarget.open) return;
    event.currentTarget.open = false;
    event.currentTarget.querySelector("summary")?.focus();
  };
  const openOnHover = (event: ReactPointerEvent<HTMLDetailsElement>) => {
    if (event.pointerType === "mouse" && window.matchMedia("(min-width: 801px) and (any-hover: hover)").matches) {
      event.currentTarget.open = true;
    }
  };
  const closeOnHoverLeave = (event: ReactPointerEvent<HTMLDetailsElement>) => {
    const menu = event.currentTarget;
    if (
      event.pointerType === "mouse" &&
      window.matchMedia("(min-width: 801px) and (any-hover: hover)").matches &&
      !menu.contains(document.activeElement)
    ) {
      menu.open = false;
    }
  };

  useEffect(() => {
    const dismissDropdowns = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      for (const menu of [products.current, solutions.current]) {
        if (menu?.open && !menu.contains(event.target)) menu.open = false;
      }
    };
    document.addEventListener("pointerdown", dismissDropdowns);
    return () => document.removeEventListener("pointerdown", dismissDropdowns);
  }, []);

  return (
    <header className="hero-nav">
      <div className="shell hero-nav-inner">
        <Link className="brand masteremis-logo" href={homeSection("top")} aria-label="Master EMIS home" onClick={close}>
          <Image src="/images/masteremis-logo-original.png" alt="Master EMIS — Education Management Information System" width={1378} height={307} priority />
        </Link>
        <button className="hero-menu" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(value => !value)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="site-menu" className={open ? "is-open" : ""} aria-label="Primary navigation">
          <Link className={page === "home" ? "active" : undefined} href={homeSection("top")} aria-current={page === "home" ? "page" : undefined} onClick={close}>Home</Link>
          <Link className={page === "features" ? "active" : undefined} href="/features" aria-current={page === "features" ? "page" : undefined} onClick={close}>Features</Link>
          <details className={`product-nav${page === "products" ? " product-nav-current" : ""}`} name="header-dropdown" ref={products} onKeyDown={handleDropdownKey} onPointerEnter={openOnHover} onPointerLeave={closeOnHoverLeave}>
            <summary>Products <ChevronDown size={14} aria-hidden="true" /></summary>
            <div className="product-nav-panel">
              {productLinks.map(({ title, links }) => (
                <div className="product-nav-group" key={title}>
                  <h2>{title}</h2>
                  {links.map(({ title: label, href, detail, icon: Icon }) => (
                    <Link key={href} href={href} onClick={close}>
                      <Icon size={18} aria-hidden="true" />
                      <span><strong>{label}</strong><small>{detail}</small></span>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </details>
          <Link className={page === "modules" ? "active" : undefined} href="/modules" aria-current={page === "modules" ? "page" : undefined} onClick={close}>Modules</Link>
          <details className="product-nav" name="header-dropdown" ref={solutions} onKeyDown={handleDropdownKey} onPointerEnter={openOnHover} onPointerLeave={closeOnHoverLeave}>
            <summary>Solutions <ChevronDown size={14} aria-hidden="true" /></summary>
            <ul className="product-nav-panel solutions-nav-panel">
              {educationSectors.map(({ id, title }) => (
                <li key={id}><Link href={homeSection(id)} onClick={close}>{title}</Link></li>
              ))}
            </ul>
          </details>
          <Link className={page === "about" ? "active" : undefined} href="/about" aria-current={page === "about" ? "page" : undefined} onClick={close}>About us</Link>
          <Link className={page === "pricing" ? "active" : undefined} href="/pricing" aria-current={page === "pricing" ? "page" : undefined} onClick={close}>Pricing</Link>
          <Link className={page === "contact" ? "active" : undefined} href="/contact" aria-current={page === "contact" ? "page" : undefined} onClick={close}>Contact</Link>
          <div className="hero-nav-mobile-actions">
            <a href="#" onClick={close}>Log in</a>
            <Link className="hero-nav-mobile-demo" href={homeSection("request-demo")} onClick={close}>Request a demo</Link>
          </div>
        </nav>
        <div className="hero-nav-actions">
          <a href="#">Log in</a>
          <Link className="btn btn-primary btn-sm" href={homeSection("request-demo")} onClick={close}>Request a demo</Link>
        </div>
      </div>
    </header>
  );
}
