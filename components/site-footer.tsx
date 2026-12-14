"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Design directions", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteFooter() {
  const pathname = usePathname();
  const compact = pathname === "/";

  return (
    <footer className={`site-footer ${compact ? "site-footer-compact" : "site-footer-full"}`}>
      <div className="footer-inner">
        <Link href="/" className="footer-brand" aria-label="Studio Mpho home">
          <span>Studio Mpho</span>
        </Link>
        {!compact && (
          <nav className="footer-links" aria-label="Footer navigation">
            {footerLinks.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          </nav>
        )}
        <p className="footer-note">
          © {new Date().getFullYear()} Studio Mpho. Residential and commercial interior design. Harare, Zimbabwe.
        </p>
      </div>
    </footer>
  );
}
