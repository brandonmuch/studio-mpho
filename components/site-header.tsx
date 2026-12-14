"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { House, Layers3, Sparkles, Info, Mail } from "lucide-react";
import { NavBar, type NavItem } from "@/components/ui/tubelight-navbar";

const navItems: NavItem[] = [
  { name: "Home", url: "/", icon: House },
  { name: "Projects", url: "/projects", icon: Layers3 },
  { name: "Services", url: "/services", icon: Sparkles },
  { name: "About", url: "/about", icon: Info },
  { name: "Contact", url: "/contact", icon: Mail },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuPanelRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const getFocusable = () => menuPanelRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [];
    document.body.style.overflow = "hidden";
    getFocusable()[0]?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setMenuOpen(false); return; }
      if (event.key === "Tab") {
        const focusable = Array.from(getFocusable());
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [menuOpen]);

  return (
    <header className="site-header" aria-label="Site navigation">
      <Link href="/" className="site-brand" aria-label="Studio Mpho home">
        <span style={{ display: "inline-flex", alignItems: "center", color: "#fff", fontSize: 20, fontWeight: 650, letterSpacing: "-.055em", lineHeight: 1 }}>Studio Mpho</span>
      </Link>
      <NavBar items={navItems} />
      <button
        type="button"
        className="mobile-menu-toggle"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="studio-mpho-mobile-menu"
        id="studio-mpho-mobile-menu-toggle"
        onClick={() => setMenuOpen((current) => !current)}
      >
        <span>{menuOpen ? "Close" : "Menu"}</span>
        <span className="mobile-menu-toggle-icon" aria-hidden="true"><i /><i /></span>
      </button>
      {menuOpen && (
        <div className="mobile-menu-overlay" id="studio-mpho-mobile-menu">
          <button className="mobile-menu-backdrop" type="button" aria-label="Close navigation" onClick={closeMenu} />
          <section ref={menuPanelRef} className="mobile-menu-panel" role="dialog" aria-modal="true" aria-label="Site navigation">
            <div className="mobile-menu-visual">
              <Image src="/stitch/the_walnut_residence.jpg" alt="" fill sizes="(max-width: 640px) 100vw, 520px" />
              <div className="mobile-menu-visual-caption">
                <strong>Spaces shaped around the way you live.</strong>
                <small>Interior design · Spatial planning · Styling</small>
              </div>
            </div>
            <div className="mobile-menu-content">
              <div className="mobile-menu-topline">
                <button type="button" onClick={closeMenu}>
                  <span>Close</span>
                  <span className="mobile-menu-close-icon" aria-hidden="true"><i /><i /></span>
                </button>
              </div>
              <nav className="mobile-menu-links" aria-label="Main navigation">
                {navItems.map((item) => {
                  const active = pathname === item.url || (item.url === "/projects" && pathname.startsWith("/projects/"));
                  return (
                    <Link href={item.url} key={item.url} onClick={closeMenu} aria-current={active ? "page" : undefined}>
                      {item.name}
                    </Link>
                  );
                })}
              </nav>
              <Link href="/contact" className="mobile-menu-cta" onClick={closeMenu}>Start a project</Link>
            </div>
          </section>
        </div>
      )}
    </header>
  );
}
